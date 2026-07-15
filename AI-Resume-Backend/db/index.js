import pkg from 'pg';
const { Pool } = pkg;

// 💡 ADD THESE LOGS HERE TEMPORARILY:
console.log('--- Database Credential Type Check ---');
console.log('DB_USER type:', typeof process.env.DB_USER, `Value: (${process.env.DB_USER})`);
console.log('DB_PASSWORD type:', typeof process.env.DB_PASSWORD, `Value: (${process.env.DB_PASSWORD})`);
console.log('---------------------------------------');

// The Pool auto-reads from process.env variables we set up
const pool = new Pool({
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '5432'),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

// Clean wrapper pattern for unified usage across files
export const query = (text, params) => {
  return pool.query(text, params);
};