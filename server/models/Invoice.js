const mongoose = require('mongoose');

const InvoiceSchema = new mongoose.Schema({
  invoiceId: { type: String, required: true, unique: true }, // Using invoiceId for the business ID (e.g., INV-001)
  client: { type: String, required: true },
  email: { type: String },
  project: { type: String },
  amount: { type: Number, required: true },
  tax: { type: Number, default: 18 },
  status: { type: String, default: 'Draft' },
  date: { type: String },
  due: { type: String },
  items: [{
    desc: { type: String },
    qty: { type: Number },
    rate: { type: Number }
  }],
}, { timestamps: true });

module.exports = mongoose.model('Invoice', InvoiceSchema);
