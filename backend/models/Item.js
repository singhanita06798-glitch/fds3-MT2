const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({
  itemName: { type: String, required: true, trim: true, maxlength: 100 },
  description: { type: String, required: true, trim: true, maxlength: 1000 },
  reportType: { type: String, required: true, enum: ["Lost", "Found"] },
  category: {
    type: String, required: true,
    enum: ["Electronics", "ID Card", "Books", "Bags", "Accessories", "Other"]
  },
  location: { type: String, required: true, trim: true },
  reportDate: { type: Date, required: true },
  studentName: { type: String, required: true, trim: true },
  rollNumber: { type: String, required: true, trim: true },
  contactEmail: {
    type: String, required: true, trim: true, lowercase: true,
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter a valid email address"]
  },
  status: { type: String, enum: ["Open", "Claimed", "Returned"], default: "Open" }
}, { timestamps: true });

module.exports = mongoose.model("Item", itemSchema);
