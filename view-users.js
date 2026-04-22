require('dotenv').config();
const { Client } = require('pg');

async function viewUsers() {
  const client = new Client({
    user: process.env.DB_USER || 'postgres',
    host: process.env.DB_HOST || '127.0.0.1',
    database: process.env.DB_NAME || 'sbd_store_completed',
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT || 5432,
  });

  try {
    await client.connect();
    const res = await client.query('SELECT id, name, username, email, phone, balance FROM users');
    console.table(res.rows);
  } catch (err) {
    console.error('Error fetching users:', err.message);
  } finally {
    await client.end();
  }
}

viewUsers();
