const mongoose = require('mongoose');

const QuoteSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String },
  company: { type: String },
  service: { type: String },
  budget: { type: String },
  timeline: { type: String },
  desc: { type: String },
  status: { type: String, default: 'New' },
  date: { type: String },
  hearAbout: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Quote', QuoteSchema);
