const Record = require("../models/record.model");
const { Op } = require("sequelize");

exports.getSummary = async (req, res) => {
  try {
    const income = await Record.sum("amount", {
      where: { type: "income" },
    });

    const expense = await Record.sum("amount", {
      where: { type: "expense" },
    });

    const totalIncome = income || 0;
    const totalExpense = expense || 0;

    const balance = totalIncome - totalExpense;

    res.json({
      totalIncome,
      totalExpense,
      balance,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};