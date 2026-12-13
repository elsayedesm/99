import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import mysql from 'mysql2';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import rateLimit from 'express-rate-limit';
import { randomBytes, randomUUID, timingSafeEqual } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { initialData } from './data.js';
import { initialCampaignResultSeeds, validateCampaignResultPayload } from './campaign-results.js';
import { validateAdminCredentialsPayload } from './admin-credentials.js';
import { MySqlRateLimitStore } from './mysql-rate-limit-store.js';
import { parseJsonObject } from './database-json.js';

const app = express();
const nodeEnv = process.env.NODE_ENV;
if (nodeEnv !== 'development' && nodeEnv !== 'production') {
  throw new Error('NODE_ENV must be explicitly set to "development" or "production"');
}
const isProduction = nodeEnv === 'production';
const configuredPort = process.env.PORT;
if (isProduction && !configuredPort) {
  throw new Error('PORT must be provided by the production host');
}
const port = Number(configuredPort || 5000);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be an integer between 1 and 65535');
}
const adminUsername = process.env.ADMIN_USERNAME || '';
const adminPassword = process.env.ADMIN_PASSWORD || '';
const jwtSecret = process.env.JWT_SECRET || (isProduction ? '' : randomBytes(32).toString('hex'));
const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const distDirectory = path.join(currentDirectory, 'dist');
const adminCookieName = 'ninety_nine_admin';
const csrfCookieName = 'ninety_nine_csrf';
const cookieSameSite = (process.env.ADMIN_COOKIE_SAME_SITE || 'strict').toLowerCase();
const configuredProxyHops = process.env.TRUST_PROXY_HOPS || '1';
const proxyHops = Number(configuredProxyHops);

if (!['strict', 'lax', 'none'].includes(cookieSameSite)) {
  throw new Error('ADMIN_COOKIE_SAME_SITE must be strict, lax, or none');
}
if (!isProduction && cookieSameSite === 'none') {
  throw new Error('ADMIN_COOKIE_SAME_SITE=none requires production HTTPS');
}
if (isProduction && (!Number.isInteger(proxyHops) || proxyHops < 0)) {
  throw new Error('TRUST_PROXY_HOPS must be a non-negative integer');
}
app.set('trust proxy', isProduction ? proxyHops : false);

if (!adminUsername || adminUsername.length > 50 || !adminPassword) {
  throw new Error('ADMIN_USERNAME must be configured with at most 50 characters, and ADMIN_PASSWORD must be configured');
}

if (isProduction) {
  const requiredVariables = ['JWT_SECRET', 'DB_HOST', 'DB_USER', 'DB_PASSWORD', 'DB_NAME'];
  const missingVariables = requiredVariables.filter((name) => !process.env[name]);
  if (missingVariables.length) {
    throw new Error(`Missing required production environment variables: ${missingVariables.join(', ')}`);
  }
  if (jwtSecret.length < 32) {
    throw new Error('JWT_SECRET must be at least 32 characters in production');
  }
  if (adminPassword.length < 12) {
    throw new Error('ADMIN_PASSWORD must be at least 12 characters in production');
  }
}

const allowedOrigins = new Set(
  (process.env.FRONTEND_ORIGINS || '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)
);

const corsMiddleware = cors({
  credentials: true,
  origin(origin, callback) {
    if (!origin || allowedOrigins.has(origin)) return callback(null, true);
    if (!isProduction && /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
      return callback(null, true);
    }
    return callback(new Error('Origin is not allowed by CORS'));
  }
});
app.use((req, res, next) => {
  const origin = req.get('origin');
  if (!origin) return next();
  try {
    if (new URL(origin).host === req.get('host')) return next();
  } catch {
    return res.status(403).json({ message: 'Invalid request origin' });
  }
  return corsMiddleware(req, res, next);
});
app.use(cookieParser());
app.use(express.json({ limit: '10mb' }));

let db = null;
let usingFallbackStore = false;
const localUserStore = new Map();

const queryDb = (sql, params = []) => new Promise((resolve, reject) => {
  if (!db) {
    reject(new Error('Database unavailable'));
    return;
  }
  db.query(sql, params, (err, result) => err ? reject(err) : resolve(result));
});

const obsoleteCampaignResultIds = [
  '00516b4b-2f41-4e82-996b-25a5dd9084d2',
  '1f6580eb-cc02-41f4-8a14-32b051093211',
  'c6f0be2b-e70b-4425-901c-677ceae67c20'
];

const cookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: cookieSameSite,
  path: '/api'
};

const csrfCookieOptions = {
  ...cookieOptions,
  httpOnly: false,
  maxAge: 60 * 60 * 1000
};

const setAdminSessionCookie = (res, token) => {
  res.cookie(adminCookieName, token, { ...cookieOptions, maxAge: 60 * 60 * 1000 });
};

const clearAdminSessionCookie = (res) => {
  res.clearCookie(adminCookieName, cookieOptions);
};

const hasValidCsrfToken = (req) => {
  const cookieToken = req.cookies[csrfCookieName] || '';
  const headerToken = req.get('x-csrf-token') || '';
  const cookieBuffer = Buffer.from(cookieToken);
  const headerBuffer = Buffer.from(headerToken);

  return Boolean(cookieBuffer.length) &&
    cookieBuffer.length === headerBuffer.length &&
    timingSafeEqual(cookieBuffer, headerBuffer);
};

const requireCsrf = (req, res, next) => {
  if (!hasValidCsrfToken(req)) {
    return res.status(403).json({ message: 'Invalid CSRF token' });
  }
  next();
};

const loginRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { message: 'Too many login attempts. Please try again later.' },
  store: isProduction ? new MySqlRateLimitStore(queryDb, 'admin-login') : undefined
});

const contactRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { message: 'Too many messages. Please try again later.' },
  store: isProduction ? new MySqlRateLimitStore(queryDb, 'contact-message') : undefined
});

const getDbConfig = () => ({
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'admin',
  password: process.env.DB_PASSWORD || adminPassword,
  database: process.env.DB_NAME || 'ninetynine_db',
  connectTimeout: 2000,
  multipleStatements: true,
  charset: 'utf8mb4'
});

const syncFallbackUser = () => {
  localUserStore.set(adminUsername, bcrypt.hashSync(adminPassword, 12));
};

const buildDefaultSiteData = () => JSON.parse(JSON.stringify(initialData));

const connectWithMySQL = async () => {
  const configuredHost = process.env.DB_HOST || '127.0.0.1';
  const hosts = isProduction
    ? [configuredHost]
    : Array.from(new Set([configuredHost, 'localhost', '127.0.0.1']));

  for (const host of hosts) {
    const candidate = mysql.createConnection({
      ...getDbConfig(),
      host,
      database: process.env.DB_NAME || 'ninetynine_db',
    });

    try {
      await new Promise((resolve, reject) => {
        candidate.connect((err) => {
          if (err) {
            candidate.destroy();
            reject(err);
            return;
          }
          resolve();
        });
      });

      db = candidate;
      return true;
    } catch (error) {
      console.warn(`MySQL connection failed for host ${host}:`, error.message);
    }
  }

  return false;
};

const ensureDatabaseSchema = () => {
  if (!db) return;

  const schemaSql = `
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(50) NOT NULL UNIQUE,
      password_hash VARCHAR(255) NOT NULL,
      role ENUM('admin') DEFAULT 'admin',
      auth_version INT NOT NULL DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS settings (
      id INT AUTO_INCREMENT PRIMARY KEY,
      key_name VARCHAR(100) NOT NULL UNIQUE,
      value_json JSON NOT NULL,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS works (
      id VARCHAR(100) PRIMARY KEY,
      category VARCHAR(50) NOT NULL,
      title_en TEXT NOT NULL,
      title_ar TEXT NOT NULL,
      client_en TEXT NOT NULL,
      client_ar TEXT NOT NULL,
      summary_en TEXT NOT NULL,
      summary_ar TEXT NOT NULL,
      details_en LONGTEXT NOT NULL,
      details_ar LONGTEXT NOT NULL,
      metrics_en TEXT NOT NULL,
      metrics_ar TEXT NOT NULL,
      image TEXT,
      video_url TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS campaign_results (
      id CHAR(36) PRIMARY KEY,
      image TEXT NOT NULL,
      caption_en TEXT NOT NULL,
      caption_ar TEXT NOT NULL,
      description_en TEXT NOT NULL,
      description_ar TEXT NOT NULL,
      sort_order INT UNSIGNED NOT NULL DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_campaign_results_order (sort_order, created_at)
    );

    CREATE TABLE IF NOT EXISTS messages (
      id VARCHAR(100) PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL,
      phone VARCHAR(255) NOT NULL,
      service VARCHAR(255) NOT NULL,
      budget VARCHAR(255) DEFAULT '',
      message TEXT NOT NULL,
      date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      read_flag TINYINT(1) DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS site_content (
      id INT AUTO_INCREMENT PRIMARY KEY,
      section_name VARCHAR(50) NOT NULL UNIQUE,
      content_json JSON NOT NULL,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS media_assets (
      id CHAR(36) PRIMARY KEY,
      mime_type VARCHAR(100) NOT NULL,
      content LONGBLOB NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;

  const ensureColumn = async (table, column, definition) => {
    const rows = await queryDb(
      `SELECT 1 FROM information_schema.COLUMNS
       WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ? AND COLUMN_NAME = ?`,
      [table, column]
    );
    if (!rows.length) {
      await queryDb(`ALTER TABLE \`${table}\` ADD COLUMN \`${column}\` ${definition}`);
    }
  };

  const migrations = [
    { version: 1, up: () => queryDb(schemaSql) },
    {
      version: 2,
      up: async () => {
        await ensureColumn('users', 'auth_version', 'INT NOT NULL DEFAULT 0');
        await queryDb(
          `CREATE TABLE IF NOT EXISTS rate_limit_counters (
            rate_key VARCHAR(255) PRIMARY KEY,
            hit_count INT UNSIGNED NOT NULL,
            reset_at BIGINT UNSIGNED NOT NULL,
            INDEX idx_rate_limit_reset_at (reset_at)
          ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`
        );
      }
    },
    {
      version: 3,
      up: () => queryDb(
        `CREATE TABLE IF NOT EXISTS campaign_results (
          id CHAR(36) PRIMARY KEY,
          image TEXT NOT NULL,
          caption_en TEXT NOT NULL,
          caption_ar TEXT NOT NULL,
          description_en TEXT NOT NULL,
          description_ar TEXT NOT NULL,
          sort_order INT UNSIGNED NOT NULL DEFAULT 0,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          INDEX idx_campaign_results_order (sort_order, created_at)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`
      )
    },
    {
      version: 4,
      up: async () => {
        await ensureColumn('campaign_results', 'description_en', 'TEXT NULL');
        await ensureColumn('campaign_results', 'description_ar', 'TEXT NULL');
        await queryDb(
          "UPDATE campaign_results SET description_en = '' WHERE description_en IS NULL"
        );
        await queryDb(
          "UPDATE campaign_results SET description_ar = '' WHERE description_ar IS NULL"
        );
        await queryDb(
          'ALTER TABLE `campaign_results` MODIFY COLUMN `description_en` TEXT NOT NULL'
        );
        await queryDb(
          'ALTER TABLE `campaign_results` MODIFY COLUMN `description_ar` TEXT NOT NULL'
        );
      }
    },
    {
      version: 5,
      up: async () => {
        const rows = await queryDb(
          'SELECT COALESCE(MAX(sort_order), -1) AS maxSortOrder FROM campaign_results'
        );
        let sortOrder = Number(rows[0]?.maxSortOrder ?? -1) + 1;

        for (const seed of initialCampaignResultSeeds) {
          const validation = validateCampaignResultPayload(seed);
          if (validation.error) {
            throw new Error(`Invalid campaign result seed ${seed.id}: ${validation.error}`);
          }

          const result = validation.value;
          await queryDb(
            `INSERT IGNORE INTO campaign_results (id, image, caption_en, caption_ar, description_en, description_ar, sort_order)
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [
              seed.id,
              result.image,
              result.captionEn,
              result.captionAr,
              result.descriptionEn,
              result.descriptionAr,
              sortOrder++
            ]
          );
        }
      }
    },
    {
      version: 6,
      up: async () => {
        const seedIds = initialCampaignResultSeeds.map(seed => seed.id);
        const placeholders = seedIds.map(() => '?').join(', ');
        const seedRows = await queryDb(
          `SELECT id, sort_order FROM campaign_results WHERE id IN (${placeholders})`,
          seedIds
        );
        if (seedRows.length !== initialCampaignResultSeeds.length) {
          throw new Error('Campaign result seeds are missing from the database');
        }

        const earlierRows = await queryDb(
          `SELECT COUNT(*) AS count FROM campaign_results
           WHERE id NOT IN (${placeholders}) AND sort_order < ?`,
          [...seedIds, initialCampaignResultSeeds.length]
        );
        const seedsAreFirst = initialCampaignResultSeeds.every(seed => {
          const row = seedRows.find(item => item.id === seed.id);
          return Number(row?.sort_order) === seed.sortOrder;
        });
        if (seedsAreFirst && Number(earlierRows[0]?.count) === 0) return;

        await queryDb('START TRANSACTION');
        try {
          await queryDb(
            `UPDATE campaign_results
             SET sort_order = sort_order + ?
             WHERE id NOT IN (${placeholders})`,
            [initialCampaignResultSeeds.length, ...seedIds]
          );
          for (const seed of initialCampaignResultSeeds) {
            await queryDb(
              'UPDATE campaign_results SET sort_order = ? WHERE id = ?',
              [seed.sortOrder, seed.id]
            );
          }
          await queryDb('COMMIT');
        } catch (error) {
          await queryDb('ROLLBACK');
          throw error;
        }
      }
    },
    {
      version: 7,
      up: () => queryDb(
        `DELETE FROM campaign_results WHERE id IN (?, ?, ?)`,
        obsoleteCampaignResultIds
      )
    },
    {
      version: 8,
      up: () => queryDb('DELETE FROM works WHERE id = ?', ['project-every-pull'])
    }
  ];

  const validateSchema = async () => {
    const requiredColumns = {
      users: ['id', 'username', 'password_hash', 'role', 'auth_version'],
      settings: ['key_name', 'value_json'],
      works: ['id', 'category', 'title_en', 'title_ar', 'client_en', 'client_ar', 'summary_en', 'summary_ar', 'details_en', 'details_ar', 'metrics_en', 'metrics_ar', 'image', 'video_url', 'created_at'],
      campaign_results: ['id', 'image', 'caption_en', 'caption_ar', 'description_en', 'description_ar', 'sort_order', 'created_at'],
      messages: ['id', 'name', 'email', 'phone', 'service', 'budget', 'message', 'date', 'read_flag'],
      site_content: ['section_name', 'content_json'],
      media_assets: ['id', 'mime_type', 'content']
    };
    const missingColumns = [];

    for (const [table, columns] of Object.entries(requiredColumns)) {
      const rows = await queryDb(
        `SELECT COLUMN_NAME FROM information_schema.COLUMNS
         WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ?`,
        [table]
      );
      const existingColumns = new Set(rows.map((row) => row.COLUMN_NAME));
      for (const column of columns) {
        if (!existingColumns.has(column)) missingColumns.push(`${table}.${column}`);
      }
    }

    if (missingColumns.length) {
      throw new Error(`Database schema is incompatible; missing columns: ${missingColumns.join(', ')}`);
    }
  };

  const migrationLock = 'ninety_nine_schema_migrations';
  return queryDb('SELECT GET_LOCK(?, 30) AS acquired', [migrationLock])
    .then(async (lockRows) => {
      if (Number(lockRows[0]?.acquired) !== 1) {
        throw new Error('Could not acquire the database migration lock');
      }

      try {
        await queryDb(
          `CREATE TABLE IF NOT EXISTS schema_migrations (
            version INT NOT NULL PRIMARY KEY,
            applied_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
          ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`
        );
        const appliedRows = await queryDb('SELECT version FROM schema_migrations');
        const appliedVersions = new Set(appliedRows.map((row) => Number(row.version)));

        for (const migration of migrations) {
          if (appliedVersions.has(migration.version)) continue;
          await migration.up();
          await queryDb('INSERT INTO schema_migrations (version) VALUES (?)', [migration.version]);
        }

        await validateSchema();

        const existingAdmin = await queryDb(
          "SELECT id FROM users WHERE role = 'admin' LIMIT 1"
        );
        if (!existingAdmin.length) {
          const adminHash = await bcrypt.hash(adminPassword, 12);
          await queryDb(
            `INSERT IGNORE INTO users (username, password_hash, role)
             VALUES (?, ?, 'admin')`,
            [adminUsername, adminHash]
          );
        }

        const defaultData = buildDefaultSiteData();
        await queryDb(
          `INSERT IGNORE INTO settings (key_name, value_json) VALUES ('site-settings', ?)`,
          [JSON.stringify(defaultData.settings || {})]
        );
        await queryDb(
          `INSERT IGNORE INTO site_content (section_name, content_json) VALUES ('site-data', ?)`,
          [JSON.stringify(defaultData)]
        );

        for (const work of initialData.works || []) {
          await queryDb(
            `INSERT IGNORE INTO works (id, category, title_en, title_ar, client_en, client_ar, summary_en, summary_ar, details_en, details_ar, metrics_en, metrics_ar, image, video_url, created_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
              work.id, work.category, work.titleEn, work.titleAr, work.clientEn, work.clientAr,
              work.summaryEn, work.summaryAr, work.detailsEn, work.detailsAr, work.metricsEn,
              work.metricsAr, work.image || '', work.videoUrl || '',
              work.createdAt || new Date().toISOString().slice(0, 19).replace('T', ' ')
            ]
          );
        }

        const previousSeedImages = [
          {
            id: 'w1',
            image: 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=800&q=80'
          },
          {
            id: 'w2',
            image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80'
          },
          {
            id: 'w3',
            image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80'
          }
        ];
        for (const previous of previousSeedImages) {
          const seededWork = initialData.works.find((work) => work.id === previous.id);
          if (!seededWork) throw new Error(`Missing seeded work ${previous.id}`);
          await queryDb(
            'UPDATE works SET image = ? WHERE id = ? AND image = ?',
            [seededWork.image, seededWork.id, previous.image]
          );
        }

      console.log(`Admin user ready: ${adminUsername}`);
      } finally {
        await queryDb('SELECT RELEASE_LOCK(?)', [migrationLock]);
      }
    })
    .catch((error) => {
      console.error('Failed to initialize database schema:', error);
      throw error;
    });
};

const bootstrapAuthStore = async () => {
  if (!isProduction) syncFallbackUser();

  try {
    const connected = await connectWithMySQL();
    if (!connected) {
      if (isProduction) throw new Error('MySQL is required in production but is unavailable');
      usingFallbackStore = true;
      console.warn('MySQL unavailable; using local auth fallback for development only.');
      return;
    }

    usingFallbackStore = false;
    console.log('MySQL connected');
    await ensureDatabaseSchema();
  } catch (error) {
    db?.destroy();
    db = null;
    if (isProduction) throw error;
    usingFallbackStore = true;
    console.warn('MySQL initialization failed; using local auth fallback for development only:', error.message);
  }
};

const requireAdmin = (req, res, next) => {
  const token = req.cookies[adminCookieName];
  if (!token) {
    return res.status(401).json({ message: 'Admin session required' });
  }

  let decoded;
  try {
    decoded = jwt.verify(token, jwtSecret);
  } catch (error) {
    return res.status(401).json({ message: 'Invalid token' });
  }

  if (decoded.role !== 'admin') {
    return res.status(403).json({ message: 'Admin role required' });
  }
  if (!['GET', 'HEAD', 'OPTIONS'].includes(req.method) && !hasValidCsrfToken(req)) {
    return res.status(403).json({ message: 'Invalid CSRF token' });
  }

  if (!db) {
    if (usingFallbackStore && decoded.authVersion === 0) {
      req.user = decoded;
      return next();
    }
    return res.status(503).json({ message: 'Database unavailable' });
  }

  queryDb('SELECT auth_version FROM users WHERE username = ?', [decoded.username])
    .then((rows) => {
      if (!rows.length || Number(rows[0].auth_version) !== Number(decoded.authVersion)) {
        return res.status(401).json({ message: 'Admin session has expired' });
      }
      req.user = decoded;
      next();
    })
    .catch((error) => {
      console.error('Failed to validate admin session:', error);
      res.status(500).json({ message: 'Could not validate admin session' });
    });
};

const mapDbRowToCampaignResult = (row) => ({
  id: row.id,
  image: row.image,
  captionEn: row.caption_en,
  captionAr: row.caption_ar,
  descriptionEn: row.description_en || '',
  descriptionAr: row.description_ar || '',
  sortOrder: Number(row.sort_order),
  createdAt: row.created_at
});

const mapDbRowToMessage = (row) => ({
  id: row.id,
  name: row.name,
  email: row.email,
  phone: row.phone,
  service: row.service,
  budget: row.budget,
  message: row.message,
  date: row.date,
  read: Boolean(row.read_flag)
});

const mapDbRowToSetting = (row) => parseJsonObject(row.value_json);

const mapDbRowToSiteData = (row) => parseJsonObject(row.content_json);

const ensureSettingsSeed = (cb) => {
  if (!db) return cb(null, {});

  db.query('SELECT * FROM settings WHERE key_name = ?', ['site-settings'], (err, rows) => {
    if (err) return cb(err);
    if (rows.length) {
      try {
        return cb(null, mapDbRowToSetting(rows[0]));
      } catch (parseError) {
        return cb(parseError);
      }
    }

    const defaultSettings = buildDefaultSiteData().settings || {};
    db.query(
      `INSERT INTO settings (key_name, value_json)
       VALUES ('site-settings', ?)
       ON DUPLICATE KEY UPDATE value_json = VALUES(value_json)`,
      [JSON.stringify(defaultSettings)],
      (insertErr) => {
        if (insertErr) return cb(insertErr);
        cb(null, defaultSettings);
      }
    );
  });
};

const ensureSiteDataSeed = (cb) => {
  if (!db) return cb(null, buildDefaultSiteData());

  db.query('SELECT * FROM site_content WHERE section_name = ?', ['site-data'], (err, rows) => {
    if (err) return cb(err);
    if (rows.length) {
      try {
        return cb(null, mapDbRowToSiteData(rows[0]));
      } catch (parseError) {
        return cb(parseError);
      }
    }

    const defaultData = buildDefaultSiteData();
    db.query(
      `INSERT INTO site_content (section_name, content_json)
       VALUES ('site-data', ?)
       ON DUPLICATE KEY UPDATE content_json = VALUES(content_json)`,
      [JSON.stringify(defaultData)],
      (insertErr) => {
        if (insertErr) return cb(insertErr);
        cb(null, defaultData);
      }
    );
  });
};

app.get('/api/site-settings', (req, res) => {
  if (!db) return res.status(503).json({ message: 'Database unavailable' });

  ensureSettingsSeed((err, settings) => {
    if (err) {
      console.error('Failed to load site settings:', err);
      return res.status(500).json({ message: 'Database error' });
    }
    const publicSettings = { ...settings };
    delete publicSettings.adminPin;
    res.json({ settings: publicSettings });
  });
});

app.get('/api/site-content', (req, res) => {
  res.set('Cache-Control', 'no-store');
  if (!db) return res.status(503).json({ message: 'Database unavailable' });

  ensureSiteDataSeed((err, data) => {
    if (err) {
      console.error('Failed to load site content:', err);
      return res.status(500).json({ message: 'Database error' });
    }
    const publicData = JSON.parse(JSON.stringify(data));
    publicData.messages = [];
    if (publicData.settings) delete publicData.settings.adminPin;
    res.json({ data: publicData });
  });
});

app.put('/api/site-content', requireAdmin, (req, res) => {
  if (!db) return res.status(503).json({ message: 'Database unavailable' });

  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
    return res.status(400).json({ message: 'Invalid site data' });
  }

  const payload = JSON.parse(JSON.stringify(req.body));
  delete payload.messages;
  if (payload.settings) delete payload.settings.adminPin;
  if (payload.works !== undefined) {
    if (!Array.isArray(payload.works)) {
      return res.status(400).json({ message: 'Invalid project data' });
    }

    const hasInvalidProjectUrl = payload.works.some((work) => {
      if (!work || typeof work !== 'object' || Array.isArray(work)) return false;
      const projectUrl = work.projectUrl;
      if (projectUrl === undefined || projectUrl === '') return false;
      if (typeof projectUrl !== 'string' || projectUrl.length > 2048) return true;

      try {
        const url = new URL(projectUrl);
        return (url.protocol !== 'http:' && url.protocol !== 'https:') || !url.hostname;
      } catch {
        return true;
      }
    });

    if (hasInvalidProjectUrl) {
      return res.status(400).json({ message: 'Invalid project URL' });
    }
  }
  if (payload.campaignResults !== undefined) {
    const campaignResults = payload.campaignResults;
    const isValidCopy = (copy) => copy &&
      typeof copy === 'object' &&
      !Array.isArray(copy) &&
      typeof copy.title === 'string' &&
      copy.title.length <= 500 &&
      typeof copy.description === 'string' &&
      copy.description.length <= 3000;
    if (
      !campaignResults ||
      typeof campaignResults !== 'object' ||
      Array.isArray(campaignResults) ||
      !isValidCopy(campaignResults.ar) ||
      !isValidCopy(campaignResults.en)
    ) {
      return res.status(400).json({ message: 'Invalid campaign results section content' });
    }
  }
  if (payload.teamMembers !== undefined) {
    if (!Array.isArray(payload.teamMembers) || payload.teamMembers.some((member) => (
      !member ||
      typeof member !== 'object' ||
      Array.isArray(member) ||
      typeof member.id !== 'string' ||
      !member.id.trim() ||
      member.id.length > 100 ||
      typeof member.name !== 'string' ||
      !member.name.trim() ||
      member.name.length > 255 ||
      typeof member.jobTitle !== 'string' ||
      !member.jobTitle.trim() ||
      member.jobTitle.length > 255 ||
      typeof member.description !== 'string' ||
      !member.description.trim() ||
      member.description.length > 2000 ||
      typeof member.image !== 'string' ||
      !member.image.trim() ||
      member.image.length > 2048
    ))) {
      return res.status(400).json({ message: 'Invalid team member data' });
    }
  }
  db.query(
    `INSERT INTO site_content (section_name, content_json)
     VALUES ('site-data', ?)
     ON DUPLICATE KEY UPDATE content_json = VALUES(content_json)`,
    [JSON.stringify(payload)],
    (err) => {
      if (err) return res.status(500).json({ message: 'Failed to save site data', error: err.message });

      const settings = payload.settings || {};
      db.query(
        `INSERT INTO settings (key_name, value_json)
         VALUES ('site-settings', ?)
         ON DUPLICATE KEY UPDATE value_json = VALUES(value_json)`,
        [JSON.stringify(settings)],
        (settingsErr) => {
          if (settingsErr) return res.status(500).json({ message: 'Failed to save site settings', error: settingsErr.message });
          res.json({ success: true });
        }
      );
    }
  );
});

app.get('/api/works', (req, res) => {
  if (!db) return res.status(503).json({ message: 'Database unavailable' });

  res.set('Cache-Control', 'no-store');
  ensureSiteDataSeed((err, data) => {
    if (err) {
      console.error('Failed to load works:', err);
      return res.status(500).json({ message: 'Database error' });
    }
    res.json({ works: Array.isArray(data.works) ? data.works : [] });
  });
});

app.post('/api/works', requireAdmin, (req, res) => {
  if (!db) return res.status(503).json({ message: 'Database unavailable' });

  const work = req.body;
  if (!work || typeof work !== 'object' || Array.isArray(work)) {
    return res.status(400).json({ message: 'Invalid work data' });
  }
  if (work.id !== undefined && (typeof work.id !== 'string' || !work.id.trim() || work.id.length > 100)) {
    return res.status(400).json({ message: 'Invalid work ID' });
  }
  if (work.projectUrl !== undefined && work.projectUrl !== '') {
    if (typeof work.projectUrl !== 'string' || work.projectUrl.length > 2048) {
      return res.status(400).json({ message: 'Invalid project URL' });
    }
    try {
      const url = new URL(work.projectUrl);
      if ((url.protocol !== 'http:' && url.protocol !== 'https:') || !url.hostname) {
        return res.status(400).json({ message: 'Invalid project URL' });
      }
    } catch {
      return res.status(400).json({ message: 'Invalid project URL' });
    }
  }

  const id = work.id || `w-${Date.now()}`;
  const savedWork = {
    ...work,
    id,
    category: work.category || 'video',
    titleEn: work.titleEn || '',
    titleAr: work.titleAr || '',
    clientEn: work.clientEn || '',
    clientAr: work.clientAr || '',
    summaryEn: work.summaryEn || '',
    summaryAr: work.summaryAr || '',
    detailsEn: work.detailsEn || '',
    detailsAr: work.detailsAr || '',
    metricsEn: work.metricsEn || '',
    metricsAr: work.metricsAr || '',
    image: work.image || '',
    videoUrl: work.videoUrl || '',
    createdAt: work.createdAt || Date.now()
  };

  ensureSiteDataSeed((err, data) => {
    if (err) {
      console.error('Failed to load site data before saving work:', err);
      return res.status(500).json({ message: 'Failed to save work' });
    }
    const works = Array.isArray(data.works) ? data.works : [];
    const updatedData = {
      ...data,
      works: [savedWork, ...works.filter((existingWork) => existingWork?.id !== id)]
    };
    db.query(
      `INSERT INTO site_content (section_name, content_json)
       VALUES ('site-data', ?)
       ON DUPLICATE KEY UPDATE content_json = VALUES(content_json)`,
      [JSON.stringify(updatedData)],
      (saveError) => {
        if (saveError) {
          console.error('Failed to save work to site content:', saveError);
          return res.status(500).json({ message: 'Failed to save work' });
        }
        res.json({ success: true, id });
      }
    );
  });
});

app.get('/api/campaign-results', async (req, res) => {
  res.set('Cache-Control', 'no-store');
  if (!db) return res.status(503).json({ message: 'Database unavailable' });
  try {
    const rows = await queryDb(
      'SELECT * FROM campaign_results ORDER BY sort_order ASC, created_at ASC'
    );
    res.json({ results: rows.map(mapDbRowToCampaignResult) });
  } catch (error) {
    console.error('Failed to load campaign results:', error);
    res.status(500).json({ message: 'Failed to load campaign results' });
  }
});

app.post('/api/campaign-results', requireAdmin, async (req, res) => {
  if (!db) return res.status(503).json({ message: 'Database unavailable' });
  const validation = validateCampaignResultPayload(req.body);
  if (validation.error) return res.status(400).json({ message: validation.error });

  const id = randomUUID();
  const result = { id, ...validation.value, createdAt: new Date().toISOString() };
  try {
    await queryDb(
      `INSERT INTO campaign_results (id, image, caption_en, caption_ar, description_en, description_ar, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        result.image,
        result.captionEn,
        result.captionAr,
        result.descriptionEn,
        result.descriptionAr,
        result.sortOrder
      ]
    );
    res.status(201).json({ success: true, result });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create campaign result', error: error.message });
  }
});

app.put('/api/campaign-results/:id', requireAdmin, async (req, res) => {
  if (!db) return res.status(503).json({ message: 'Database unavailable' });
  const validation = validateCampaignResultPayload(req.body);
  if (validation.error) return res.status(400).json({ message: validation.error });

  try {
    const existingRows = await queryDb(
      'SELECT created_at FROM campaign_results WHERE id = ?',
      [req.params.id]
    );
    if (!existingRows.length) return res.status(404).json({ message: 'Campaign result not found' });

    await queryDb(
      `UPDATE campaign_results
        SET image = ?, caption_en = ?, caption_ar = ?, description_en = ?, description_ar = ?, sort_order = ?
       WHERE id = ?`,
      [
        validation.value.image,
        validation.value.captionEn,
        validation.value.captionAr,
        validation.value.descriptionEn,
        validation.value.descriptionAr,
        validation.value.sortOrder,
        req.params.id
      ]
    );
    res.json({
      success: true,
      result: {
        id: req.params.id,
        ...validation.value,
        createdAt: existingRows[0].created_at
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update campaign result', error: error.message });
  }
});

app.delete('/api/campaign-results/:id', requireAdmin, async (req, res) => {
  if (!db) return res.status(503).json({ message: 'Database unavailable' });
  try {
    const result = await queryDb('DELETE FROM campaign_results WHERE id = ?', [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ message: 'Campaign result not found' });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete campaign result', error: error.message });
  }
});

app.get('/api/messages', requireAdmin, (req, res) => {
  if (!db) return res.status(503).json({ message: 'Database unavailable' });

  db.query('SELECT * FROM messages ORDER BY date DESC', (err, rows) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json({ messages: rows.map(mapDbRowToMessage) });
  });
});

app.post('/api/messages', contactRateLimit, (req, res) => {
  if (!db) return res.status(503).json({ message: 'Database unavailable' });

  const item = req.body || {};
  const name = typeof item.name === 'string' ? item.name.trim() : '';
  const email = typeof item.email === 'string' ? item.email.trim() : '';
  const phone = typeof item.phone === 'string' ? item.phone.trim() : '';
  const service = typeof item.service === 'string' ? item.service.trim() : '';
  const budget = typeof item.budget === 'string' ? item.budget.trim() : '';
  const message = typeof item.message === 'string' ? item.message.trim() : '';

  if (!name || name.length > 255 || !message || message.length > 10000) {
    return res.status(400).json({ message: 'Name and message are required and must be within the allowed length' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 255 ||
      phone.length > 255 || service.length > 255 || budget.length > 255) {
    return res.status(400).json({ message: 'Invalid email or one or more fields exceed the allowed length' });
  }

  const id = randomUUID();

  db.query(
    `INSERT INTO messages (id, name, email, phone, service, budget, message, read_flag)
     VALUES (?, ?, ?, ?, ?, ?, ?, 0)`,
    [id, name, email, phone, service, budget, message],
    (err) => {
      if (err) {
        console.error('Failed to save contact message:', err);
        return res.status(500).json({ message: 'Failed to save message' });
      }
      res.json({ success: true, id });
    }
  );
});

app.put('/api/messages/:id', requireAdmin, (req, res) => {
  if (!db) return res.status(503).json({ message: 'Database unavailable' });
  if (typeof req.body?.read !== 'boolean') {
    return res.status(400).json({ message: 'A boolean read status is required' });
  }

  db.query(
    'UPDATE messages SET read_flag = ? WHERE id = ?',
    [req.body.read ? 1 : 0, req.params.id],
    (err, result) => {
      if (err) return res.status(500).json({ message: 'Failed to update message', error: err.message });
      if (!result.affectedRows) return res.status(404).json({ message: 'Message not found' });
      res.json({ success: true });
    }
  );
});

app.delete('/api/messages/:id', requireAdmin, (req, res) => {
  if (!db) return res.status(503).json({ message: 'Database unavailable' });

  db.query('DELETE FROM messages WHERE id = ?', [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ message: 'Failed to delete message', error: err.message });
    if (!result.affectedRows) return res.status(404).json({ message: 'Message not found' });
    res.json({ success: true });
  });
});

app.put('/api/media', requireAdmin, express.raw({
  type: ['image/*', 'video/*', 'application/octet-stream'],
  limit: '32mb'
}), (req, res) => {
  if (!db) return res.status(503).json({ message: 'Database unavailable' });
  if (!Buffer.isBuffer(req.body) || !req.body.length) {
    return res.status(400).json({ message: 'Media file is required' });
  }

  const mimeType = String(req.headers['x-media-type'] || req.headers['content-type'] || '');
  if (!/^(image|video)\/[a-zA-Z0-9.+-]+$/.test(mimeType) || mimeType.toLowerCase() === 'image/svg+xml') {
    return res.status(415).json({ message: 'Only image and video files are supported' });
  }

  const id = randomUUID();
  db.query(
    'INSERT INTO media_assets (id, mime_type, content) VALUES (?, ?, ?)',
    [id, mimeType, req.body],
    (err) => {
      if (err) return res.status(500).json({ message: 'Failed to store media', error: err.message });
      res.status(201).json({ success: true, url: `/api/media/${id}` });
    }
  );
});

app.get('/api/media/:id', (req, res) => {
  if (!db) return res.status(503).json({ message: 'Database unavailable' });

  db.query(
    'SELECT mime_type, content FROM media_assets WHERE id = ?',
    [req.params.id],
    (err, rows) => {
      if (err) return res.status(500).json({ message: 'Failed to load media' });
      if (!rows.length) return res.status(404).json({ message: 'Media not found' });
      res.set('Content-Type', rows[0].mime_type);
      res.set('X-Content-Type-Options', 'nosniff');
      res.set('Content-Security-Policy', "default-src 'none'; sandbox");
      res.set('Cache-Control', 'public, max-age=31536000, immutable');
      res.send(rows[0].content);
    }
  );
});

app.delete('/api/media/:id', requireAdmin, (req, res) => {
  if (!db) return res.status(503).json({ message: 'Database unavailable' });

  db.query('DELETE FROM media_assets WHERE id = ?', [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ message: 'Failed to delete media', error: err.message });
    if (!result.affectedRows) return res.status(404).json({ message: 'Media not found' });
    res.json({ success: true });
  });
});

app.put('/api/settings', requireAdmin, (req, res) => {
  if (!db) return res.status(503).json({ message: 'Database unavailable' });

  const key = 'site-settings';
  const settings = { ...(req.body || {}) };
  delete settings.adminPin;
  const payload = JSON.stringify(settings);

  db.query(
    `INSERT INTO settings (key_name, value_json)
     VALUES (?, ?)
     ON DUPLICATE KEY UPDATE value_json = VALUES(value_json)`,
    [key, payload],
    (err) => {
      if (err) return res.status(500).json({ message: 'Failed to save settings', error: err.message });
      res.json({ success: true });
    }
  );
});

app.get('/api/csrf-token', (req, res) => {
  const csrfToken = randomBytes(32).toString('hex');
  res.cookie(csrfCookieName, csrfToken, csrfCookieOptions);
  res.set('Cache-Control', 'no-store');
  res.json({ csrfToken });
});

app.post('/api/logout', requireCsrf, (req, res) => {
  clearAdminSessionCookie(res);
  res.sendStatus(204);
});

app.post('/api/login', loginRateLimit, requireCsrf, async (req, res) => {
  const { username, password } = req.body || {};

  if (typeof username !== 'string' || typeof password !== 'string' ||
      !username.trim() || !password || username.length > 50 || password.length > 256) {
    return res.status(400).json({ message: 'Username and password are required' });
  }

  const normalizedUsername = username.trim();
  try {
    let user;
    if (usingFallbackStore) {
      const passwordHash = localUserStore.get(normalizedUsername);
      if (!passwordHash || !await bcrypt.compare(password, passwordHash)) {
        clearAdminSessionCookie(res);
        return res.status(401).json({ message: 'Invalid credentials' });
      }
      user = { username: normalizedUsername, role: 'admin', auth_version: 0 };
    } else {
      const users = await queryDb('SELECT * FROM users WHERE username = ?', [normalizedUsername]);
      if (!users.length || !await bcrypt.compare(password, users[0].password_hash)) {
        clearAdminSessionCookie(res);
        return res.status(401).json({ message: 'Invalid credentials' });
      }
      user = users[0];
    }

    const token = jwt.sign(
      {
        id: user.id,
        username: user.username,
        role: user.role,
        authVersion: Number(user.auth_version)
      },
      jwtSecret,
      { expiresIn: '1h' }
    );
    setAdminSessionCookie(res, token);
    return res.json({ user: { username: user.username, role: user.role } });
  } catch (error) {
    console.error('Login query failed:', error);
    return res.status(500).json({ message: 'Could not complete login' });
  }
});

const updateAdminCredentials = async (req, res) => {
  const validation = validateAdminCredentialsPayload(req.body, req.user.username);
  if (validation.error) return res.status(400).json({ message: validation.error });
  if (!db) return res.status(503).json({ message: 'Credential changes require MySQL' });

  const { currentPassword, username, password } = validation.value;
  try {
    const users = await queryDb(
      'SELECT id, password_hash FROM users WHERE username = ?',
      [req.user.username]
    );
    if (!users.length || !await bcrypt.compare(currentPassword, users[0].password_hash)) {
      return res.status(401).json({ message: 'Current password is incorrect' });
    }

    const passwordHash = password
      ? await bcrypt.hash(password, 12)
      : users[0].password_hash;
    await queryDb(
      'UPDATE users SET username = ?, password_hash = ?, auth_version = auth_version + 1 WHERE id = ?',
      [username, passwordHash, users[0].id]
    );
    const updatedUsers = await queryDb(
      'SELECT username, auth_version FROM users WHERE id = ?',
      [users[0].id]
    );
    if (!updatedUsers.length) throw new Error('Updated admin account could not be reloaded');

    const updatedUser = updatedUsers[0];
    const token = jwt.sign(
      {
        id: users[0].id,
        username: updatedUser.username,
        role: 'admin',
        authVersion: Number(updatedUser.auth_version)
      },
      jwtSecret,
      { expiresIn: '1h' }
    );
    setAdminSessionCookie(res, token);
    return res.json({
      success: true,
      user: { username: updatedUser.username, role: 'admin' }
    });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'That username is already in use' });
    }
    console.error('Admin credentials change failed:', error);
    return res.status(500).json({ message: 'Could not update admin credentials' });
  }
};

app.put('/api/admin/credentials', requireAdmin, updateAdminCredentials);
app.put('/api/admin/password', requireAdmin, updateAdminCredentials);

app.get('/api/admin-check', requireAdmin, (req, res) => {
  res.json({ valid: true, user: { username: req.user.username, role: req.user.role } });
});

app.get('/health', (req, res) => {
  const ready = Boolean(db);
  res.json({
    ok: ready,
    status: ready ? 'server-ready' : 'database-unavailable',
    database: db ? 'mysql' : 'unavailable',
    authMode: usingFallbackStore ? 'local-fallback' : 'mysql'
  });
});

app.use('/api', (req, res) => {
  res.status(404).json({ message: 'API endpoint not found' });
});

app.use(express.static(distDirectory));
app.get(/^(?!\/api\/).*/, (req, res, next) => {
  res.sendFile(path.join(distDirectory, 'index.html'), (error) => {
    if (error) next();
  });
});

bootstrapAuthStore()
  .then(() => {
    app.listen(port, isProduction ? '0.0.0.0' : '127.0.0.1', () => {
      console.log(`Ninety Nine server listening on port ${port}`);
    });
  })
  .catch((error) => {
    console.error('Server startup failed:', error);
    process.exitCode = 1;
  });
