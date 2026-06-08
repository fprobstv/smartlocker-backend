import pg from 'pg';

const pool = new pg.Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'entregas',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASS || 'senha',
});

export async function getDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS entregas (
      id TEXT PRIMARY KEY,
      locker_id TEXT NOT NULL,
      compartimento_id TEXT NOT NULL,
      condomino_id TEXT NOT NULL,
      tamanho TEXT NOT NULL CHECK(tamanho IN ('P','M','G','XG')),
      status TEXT NOT NULL DEFAULT 'AGUARDANDO_RETIRADA'
        CHECK(status IN ('AGUARDANDO_RETIRADA','RETIRADA')),
      entregador TEXT,
      codigo_retirada TEXT NOT NULL,
      created_at TEXT NOT NULL,
      retirada_em TEXT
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
