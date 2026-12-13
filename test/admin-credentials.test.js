import test from 'node:test';
import assert from 'node:assert/strict';
import { validateAdminCredentialsPayload } from '../admin-credentials.js';

test('allows changing only the username and trims it', () => {
  assert.deepEqual(
    validateAdminCredentialsPayload({
      currentPassword: 'current-password',
      newUsername: '  new-admin  ',
      newPassword: ''
    }, 'admin'),
    {
      value: {
        currentPassword: 'current-password',
        username: 'new-admin',
        password: null
      }
    }
  );
});

test('allows changing only the password', () => {
  assert.deepEqual(
    validateAdminCredentialsPayload({
      currentPassword: 'current-password',
      newUsername: '',
      newPassword: 'a-new-password'
    }, 'admin'),
    {
      value: {
        currentPassword: 'current-password',
        username: 'admin',
        password: 'a-new-password'
      }
    }
  );
});

test('rejects invalid current passwords, empty changes, and weak new passwords', () => {
  assert.equal(validateAdminCredentialsPayload({}, 'admin').error, 'Current password is required');
  assert.equal(validateAdminCredentialsPayload({
    currentPassword: 'current-password'
  }, 'admin').error, 'Enter a new username or password');
  assert.equal(validateAdminCredentialsPayload({
    currentPassword: 'current-password',
    newPassword: 'short'
  }, 'admin').error, 'New password must be 12 or more characters, up to 72 UTF-8 bytes');
  assert.equal(validateAdminCredentialsPayload({
    currentPassword: 'current-password',
    newPassword: 'é'.repeat(37)
  }, 'admin').error, 'New password must be 12 or more characters, up to 72 UTF-8 bytes');
});

test('rejects usernames longer than the database column', () => {
  assert.equal(validateAdminCredentialsPayload({
    currentPassword: 'current-password',
    newUsername: 'a'.repeat(51)
  }, 'admin').error, 'Username must be 50 characters or fewer');
});
