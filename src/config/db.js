const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("finance_dashboard", "root", "sathwik", {
  host: "localhost",
  dialect: "mysql"
});

module.exports = sequelize;