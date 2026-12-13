export const validateAdminCredentialsPayload = (payload, currentUsername) => {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return { error: 'Invalid credentials data' };
  }

  const { currentPassword, newUsername, newPassword } = payload;
  if (typeof currentPassword !== 'string' || !currentPassword || currentPassword.length > 256) {
    return { error: 'Current password is required' };
  }
  if (newUsername !== undefined && typeof newUsername !== 'string') {
    return { error: 'Invalid username' };
  }
  if (typeof newUsername === 'string' && newUsername.length > 50) {
    return { error: 'Username must be 50 characters or fewer' };
  }
  if (newPassword !== undefined && typeof newPassword !== 'string') {
    return { error: 'Invalid new password' };
  }

  const username = typeof newUsername === 'string' && newUsername.trim()
    ? newUsername.trim()
    : currentUsername;
  const password = newPassword || null;
  if (password && (
    password.length < 12 ||
    password.length > 256 ||
    Buffer.byteLength(password, 'utf8') > 72
  )) {
    return { error: 'New password must be 12 or more characters, up to 72 UTF-8 bytes' };
  }
  if (username === currentUsername && !password) {
    return { error: 'Enter a new username or password' };
  }

  return { value: { currentPassword, username, password } };
};
