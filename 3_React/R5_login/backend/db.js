// backend/db.js
import mysql from 'mysql2/promise';

export const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'r5_db',           // ← cambió de biblioteca_db a r5_db
  port: 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

export const testConnection = async () => {
  try {
    const conn = await pool.getConnection();
    console.log('Conexión a MySQL exitosa (r5_db)');
    conn.release();
  } catch (err) {
    console.error('Error al conectar a MySQL:', err.message);
  }
};