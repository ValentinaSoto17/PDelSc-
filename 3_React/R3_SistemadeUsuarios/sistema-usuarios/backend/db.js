// backend/db.js
import mysql from 'mysql2/promise';

export const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',              // XAMPP: root sin contraseña
  database: 'biblioteca_db',
  port: 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Prueba de conexión al arrancar
export const testConnection = async () => {
  try {
    const conn = await pool.getConnection();
    console.log('Conexión a MySQL exitosa (biblioteca_db)');
    conn.release();
  } catch (err) {
    console.error('Error al conectar a MySQL:', err.message);
  }
};