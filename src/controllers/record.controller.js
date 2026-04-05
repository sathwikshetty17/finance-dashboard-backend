const Record = require("../models/record.model");

exports.createRecord = async (req, res) => {
  try {
    const record = await Record.create(req.body);
    res.json(record);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


const { Op } = require("sequelize");

exports.getRecords = async (req, res) => {
  try {
    const { type, category, page = 1, limit = 5 } = req.query;

    const where = {};

    if (type) where.type = type;
    if (category) where.category = category;

    // Pagination logic
    const offset = (page - 1) * limit;

    const records = await Record.findAll({
      where,
      limit: parseInt(limit),
      offset: parseInt(offset),
    });

    res.json(records);
  } catch (err) {
    res.status(500).json({ message: "Error fetching records" });
  }
};