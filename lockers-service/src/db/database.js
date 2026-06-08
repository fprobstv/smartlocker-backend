import pg from 'pg';

const pool = new pg.Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'lockers',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASS || 'senha',
});

export async function getDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS lockers (
      id TEXT PRIMARY KEY,
      nome TEXT NOT NULL,
      endereco TEXT NOT NULL,
      condominio TEXT NOT NULL,
      created_at TEXT NOT NULL
    )
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS compartimentos (
      id TEXT PRIMARY KEY,
      locker_id TEXT NOT NULL,
      tamanho TEXT NOT NULL CHECK(tamanho IN ('P','M','G','XG')),
      numero INTEGER NOT NULL,
      ocupado BOOLEAN NOT NULL DEFAULT FALSE,
      FOREIGN KEY (locker_id) REFERENCES lockers(id)
    )
  `);
}

export async function dbAll(sql, params = []) {
  const { rows } = await pool.query(sql, params);
  return rows;
}

export async function dbGet(sql, params = []) {
  const rows = await dbAll(sql, params);
  return rows[0] ?? null;
}

export async function dbRun(sql, params = []) {
  await pool.query(sql, params);
}
