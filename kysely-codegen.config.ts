import fs from 'node:fs';

export default {
  dialect: 'postgres',
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: true,
    ca: fs.readFileSync('./certs/ca.pem', 'utf8'),
  },
};