const mysql = require("mysql2")
require('dotenv').config();

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

const db = pool.promise();

pool.getConnection((err, connection) => {
    if (err) {
        console.error('❌ Erro fatal ao conectar no banco:', err.code);
        console.error('Verifique se o XAMPP/MySQL está rodando e se a senha no .env está certa.');
    } else {
        console.log('✅ Conectado ao MySQL com sucesso!');
        connection.release();
    }
});

module.exports = db;

