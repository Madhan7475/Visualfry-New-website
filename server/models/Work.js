const mongoose = require('mongoose');

const WorkSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, required: true },
  desc: { type: String },
  tags: [String],
  bg: { type: String },
  featured: { type: Boolean, default: false },
  date: { type: String },
  thumbnail: { type: String },
  challenge: { type: String },
  solution: { type: String },
  results: { type: String },
  gallery: [String],
}, { timestamps: true });

module.exports = mongoose.model('Work', WorkSchema);
