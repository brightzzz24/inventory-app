const { Sequelize } = require("sequelize");
require("dotenv").config();

const sequelize = new Sequelize("inventory_db", "root", "", {
  // Sesuaikan user/pass mysql Anda
  host: "localhost",
  dialect: "mysql",
  logging: false,
});

module.exports = sequelize;
