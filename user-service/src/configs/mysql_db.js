const { Sequelize } = require("sequelize");
const mysql2 = require("mysql2");
require("dotenv").config();

const { DB_NAME, DB_USER, DB_PASSWORD, DB_HOST } = process.env;

const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
  host: DB_HOST,
  dialect: "mysql",
  dialectModule: mysql2,
  logging: false,
});

module.exports = sequelize;
