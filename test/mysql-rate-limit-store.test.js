import test from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import rateLimit from 'express-rate-limit';
import { MySqlRateLimitStore } from '../mysql-rate-limit-store.js';

const createSharedQuery = () => {
  const rows = new Map();
  return async (sql, params) => {
    if (sql.startsWith('INSERT INTO rate_limit_counters')) {
      const [key, resetAt, now] = params;
      const current = rows.get(key);
      if (!current || current.resetAt <= now) {
        rows.set(key, { hitCount: 1, resetAt });
      } else {
        current.hitCount++;
      }
      return;
    }

    if (sql.startsWith('SELECT hit_count')) {
      const row = rows.get(params[0]);
      return row ? [{ hit_count: row.hitCount, reset_at: row.resetAt }] : [];
    }

    if (sql.startsWith('UPDATE rate_limit_counters')) {
      const row = rows.get(params[0]);
      if (row) row.hitCount = Math.max(row.hitCount - 1, 0);
      return;
    }

    if (sql.startsWith('DELETE FROM rate_limit_counters WHERE rate_key = ? AND hit_count = 0')) {
      const row = rows.get(params[0]);
      if (row?.hitCount === 0) rows.delete(params[0]);
      return;
    }

    if (sql.startsWith('DELETE FROM rate_limit_counters WHERE rate_key = ?')) {
      rows.delete(params[0]);
      return;
    }

    throw new Error(`Unexpected query: ${sql}`);
  };
};

test('shares counters between store instances and isolates limiter namespaces', async () => {
  const query = createSharedQuery();
  const firstStore = new MySqlRateLimitStore(query, 'login');
  const secondStore = new MySqlRateLimitStore(query, 'login');
  const contactStore = new MySqlRateLimitStore(query, 'contact');

  assert.equal((await firstStore.increment('client')).totalHits, 1);
  assert.equal((await secondStore.increment('client')).totalHits, 2);
  assert.equal((await contactStore.increment('client')).totalHits, 1);
});

test('starts a new window after the prior counter expires', async () => {
  const originalNow = Date.now;
  let now = 1_000_000;
  Date.now = () => now;

  try {
    const store = new MySqlRateLimitStore(createSharedQuery(), 'login');
    assert.equal((await store.increment('client')).totalHits, 1);
    now += store.windowMs;
    const nextWindow = await store.increment('client');
    assert.equal(nextWindow.totalHits, 1);
    assert.equal(nextWindow.resetTime.getTime(), now + store.windowMs);
  } finally {
    Date.now = originalNow;
  }
});

test('decrements and resets counters for skipped requests', async () => {
  const store = new MySqlRateLimitStore(createSharedQuery(), 'login');
  await store.increment('client');
  await store.increment('client');
  await store.decrement('client');
  assert.equal((await store.get('client')).totalHits, 1);
  await store.resetKey('client');
  assert.equal(await store.get('client'), undefined);
});

test('works with express-rate-limit middleware', async () => {
  const store = new MySqlRateLimitStore(createSharedQuery(), 'integration');
  const app = express();
  app.use(rateLimit({ windowMs: 60_000, limit: 1, store }));
  app.get('/', (req, res) => res.sendStatus(204));

  const server = app.listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  const address = server.address();

  try {
    const url = `http://127.0.0.1:${address.port}/`;
    assert.equal((await fetch(url)).status, 204);
    assert.equal((await fetch(url)).status, 429);
  } finally {
    store.shutdown();
    await new Promise((resolve, reject) => {
      server.close((error) => error ? reject(error) : resolve());
    });
  }
});
