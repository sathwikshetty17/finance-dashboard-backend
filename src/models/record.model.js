const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Record = sequelize.define("Record", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  amount: DataTypes.FLOAT,
  type: DataTypes.ENUM("INCOME", "EXPENSE"),
  category: DataTypes.STRING,
  date: DataTypes.DATE,
  notes: DataTypes.STRING,
  createdBy: DataTypes.UUID
});

module.exports = Record;