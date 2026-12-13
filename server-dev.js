import dotenv from 'dotenv';

dotenv.config({ override: true });
process.env.NODE_ENV = 'development';

await import('./server.js');
