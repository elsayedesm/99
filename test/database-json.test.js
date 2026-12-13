import test from 'node:test';
import assert from 'node:assert/strict';
import { parseJsonObject } from '../database-json.js';

test('accepts JSON objects returned directly by MySQL', () => {
  const value = { works: [{ id: 'project-1' }] };
  assert.equal(parseJsonObject(value), value);
});

test('parses JSON strings returned by database drivers', () => {
  assert.deepEqual(parseJsonObject('{"works":[]}'), { works: [] });
});

test('rejects malformed or non-object JSON values', () => {
  assert.throws(() => parseJsonObject('not-json'));
  assert.throws(() => parseJsonObject('[]'), /must contain an object/);
  assert.throws(() => parseJsonObject(null), /must contain an object/);
});
