import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const serverPath = path.join(projectDirectory, 'server.js');
const productionVariables = [
  'NODE_ENV',
  'PORT',
  'ADMIN_USERNAME',
  'ADMIN_PASSWORD',
  'JWT_SECRET',
  'DB_HOST',
  'DB_PORT',
  'DB_USER',
  'DB_PASSWORD',
  'DB_NAME'
];

const runServer = (variables = {}) => {
  const env = { ...process.env };
  productionVariables.forEach((name) => delete env[name]);
  Object.assign(env, variables);

  const result = spawnSync(process.execPath, [serverPath], {
    cwd: projectDirectory,
    env,
    encoding: 'utf8',
    timeout: 5000
  });

  assert.equal(result.error, undefined, result.error?.message);
  assert.notEqual(result.status, 0, 'server should reject incomplete startup configuration');
  return `${result.stdout}${result.stderr}`;
};

test('production server does not load the local .env file when NODE_ENV is missing', () => {
  assert.match(runServer(), /NODE_ENV must be explicitly set/);
});

test('production server requires the host-provided PORT', () => {
  assert.match(runServer({ NODE_ENV: 'production' }), /PORT must be provided by the production host/);
});

test('production server rejects invalid PORT values', () => {
  assert.match(
    runServer({ NODE_ENV: 'production', PORT: 'not-a-port' }),
    /PORT must be an integer between 1 and 65535/
  );
});
