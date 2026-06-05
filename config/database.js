require('dotenv').config();
const { Sequelize } = require('sequelize');
 
const sequelize = new Sequelize(
    process.env.DB_NAME || 'tiketzone',
    process.env.DB_USER || 'root',
    process.env.DB_PASS || '',
    {
        host: process.env.DB_HOST || 'localhost',
        dialect: 'mysql',
        logging: false, // ganti ke console.log kalau mau lihat query SQL-nya
    }
);
 
module.exports = sequelize;
 