const Sequelize = require('sequelize');
require('dotenv').config();

const isLocalHost = ['localhost', '127.0.0.1'].includes(process.env.DB_HOST);

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: 'postgres',
    port: process.env.DB_PORT,
    dialectOptions: isLocalHost
      ? {}
      : { ssl: { require: true, rejectUnauthorized: false } },
  },
);

module.exports = sequelize;
