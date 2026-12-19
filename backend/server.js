const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  host: process.env.DB_HOST || 'db',
  port: Number(process.env.DB_PORT || 5432),
  user: process.env.DB_USER || 'appuser',
  password: process.env.DB_PASSWORD || 'change-this-password',
  database: process.env.DB_NAME || 'employees'
});

async function initializeDatabase() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS employees (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      role VARCHAR(100) NOT NULL
    )
  `);
  const result = await pool.query('SELECT COUNT(*) FROM employees');
  if (Number(result.rows[0].count) === 0) {
    await pool.query(
      'INSERT INTO employees (name, role) VALUES ($1, $2), ($3, $4), ($5, $6)',
      ['Asha Kumar', 'Cloud Engineer', 'Rahul Das', 'DevOps Engineer', 'Maya Singh', 'Developer']
    );
  }
}

app.get('/health', (_req, res) => res.status(200).json({ status: 'ok' }));

app.get('/api/employees', async (_req, res) => {
  try {
    const result = await pool.query('SELECT id, name, role FROM employees ORDER BY id');
    res.json(result.rows);
  } catch (error) {
    console.error('Database query failed:', error.message);
    res.status(500).json({ error: 'Unable to fetch employees' });
  }
});

app.post('/api/employees', async (req, res) => {
  const { name, role } = req.body;
  if (!name || !role) return res.status(400).json({ error: 'Name and role are required' });
  try {
    const result = await pool.query(
      'INSERT INTO employees (name, role) VALUES ($1, $2) RETURNING id, name, role',
      [name.trim(), role.trim()]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Insert failed:', error.message);
    res.status(500).json({ error: 'Unable to add employee' });
  }
});

const port = Number(process.env.PORT || 3000);
initializeDatabase()
  .then(() => app.listen(port, '0.0.0.0', () => console.log(`API listening on ${port}`)))
  .catch((error) => {
    console.error('Database initialization failed:', error);
    process.exit(1);
  });
