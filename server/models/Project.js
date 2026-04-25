const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  client: { type: String, required: true },
  name: { type: String, required: true },
  service: { type: String },
  status: { type: String, default: 'Planning' },
  progress: { type: Number, default: 0 },
  budget: { type: String },
  due: { type: String },
  pm: { type: String },
  priority: { type: String, default: 'Medium' },
}, { timestamps: true });

module.exports = mongoose.model('Project', ProjectSchema);
