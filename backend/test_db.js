const { Pool } = require('pg');
const pool = new Pool({
  host: '127.0.0.1',
  port: 5432,
  user: 'postgres',
  password: 'postgres',
  database: 'postgres', // Connect to default db
});

async function run() {
  try {
    const res = await pool.query('SELECT version();');
    console.log('Postgres version:', res.rows[0].version);
    const dbRes = await pool.query('SELECT datname FROM pg_database;');
    console.log('Databases:', dbRes.rows.map(r => r.datname));
  } catch (err) {
    console.error(err);
  } finally {
    await pool.end();
  }
}
run();
