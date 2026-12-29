const mongoose = require("mongoose");
const Item = require("../models/Item");

exports.createItem = async (req, res) => {
  try {
    const item = await Item.create(req.body);
    res.status(201).json({ message: "Item report created successfully", item });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getItems = async (req, res) => {
  try {
    const filter = {};
    if (req.query.reportType) filter.reportType = req.query.reportType;
    if (req.query.category) filter.category = req.query.category;
    if (req.query.status) filter.status = req.query.status;
    if (req.query.search) filter.itemName = { $regex: req.query.search, $options: "i" };
    const items = await Item.find(filter).sort({ createdAt: -1 });
    res.json({ count: items.length, items });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getItemById = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id))
      return res.status(400).json({ message: "Invalid item ID" });
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item report not found" });
    res.json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateItem = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id))
      return res.status(400).json({ message: "Invalid item ID" });
    const item = await Item.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true
    });
    if (!item) return res.status(404).json({ message: "Item report not found" });
    res.json({ message: "Item updated successfully", item });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteItem = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id))
      return res.status(400).json({ message: "Invalid item ID" });
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: "Item report not found" });
    res.json({ message: "Item report deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
