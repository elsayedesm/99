export const parseJsonObject = (value) => {
  const parsed = typeof value === 'string' ? JSON.parse(value) : value;
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('Database JSON column must contain an object');
  }
  return parsed;
};
