// backend/db.js
import mysql from 'mysql2/promise';

export const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'portfolio_db',
  port: 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export const testConnection = async () => {
  try {
    const conn = await pool.getConnection();
    console.log('Conexión a MySQL exitosa (portfolio_db)');
    conn.release();
  } catch (err) {
    console.error('Error al conectar a MySQL:', err.message);
  }
};