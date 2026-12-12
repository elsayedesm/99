export class MySqlRateLimitStore {
  constructor(query, prefix) {
    this.query = query;
    this.prefix = prefix;
    this.windowMs = 60_000;
    this.cleanupTimer = null;
    this.localKeys = false;
  }

  init(options) {
    this.windowMs = options.windowMs;
    const cleanupInterval = Math.min(this.windowMs, 60_000);
    this.cleanupTimer = setInterval(() => {
      this.query('DELETE FROM rate_limit_counters WHERE reset_at <= ?', [Date.now()])
        .catch((error) => console.error('Rate-limit cleanup failed:', error));
    }, cleanupInterval);
    this.cleanupTimer.unref();
  }

  getKey(key) {
    return `${this.prefix}:${key}`;
  }

  async get(key) {
    const rows = await this.query(
      'SELECT hit_count, reset_at FROM rate_limit_counters WHERE rate_key = ?',
      [this.getKey(key)]
    );
    if (!rows.length || Number(rows[0].reset_at) <= Date.now()) return undefined;

    return {
      totalHits: Number(rows[0].hit_count),
      resetTime: new Date(Number(rows[0].reset_at))
    };
  }

  async increment(key) {
    const rateKey = this.getKey(key);
    const now = Date.now();
    const resetAt = now + this.windowMs;

    await this.query(
      `INSERT INTO rate_limit_counters (rate_key, hit_count, reset_at)
       VALUES (?, 1, ?)
       ON DUPLICATE KEY UPDATE
         hit_count = IF(reset_at <= ?, 1, hit_count + 1),
         reset_at = IF(reset_at <= ?, VALUES(reset_at), reset_at)`,
      [rateKey, resetAt, now, now]
    );

    const rows = await this.query(
      'SELECT hit_count, reset_at FROM rate_limit_counters WHERE rate_key = ?',
      [rateKey]
    );
    return {
      totalHits: Number(rows[0].hit_count),
      resetTime: new Date(Number(rows[0].reset_at))
    };
  }

  async decrement(key) {
    const rateKey = this.getKey(key);
    await this.query(
      'UPDATE rate_limit_counters SET hit_count = GREATEST(hit_count - 1, 0) WHERE rate_key = ?',
      [rateKey]
    );
    await this.query(
      'DELETE FROM rate_limit_counters WHERE rate_key = ? AND hit_count = 0',
      [rateKey]
    );
  }

  async resetKey(key) {
    await this.query('DELETE FROM rate_limit_counters WHERE rate_key = ?', [this.getKey(key)]);
  }

  shutdown() {
    if (this.cleanupTimer) clearInterval(this.cleanupTimer);
  }
}
