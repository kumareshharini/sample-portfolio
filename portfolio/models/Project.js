const { Schema, model } = require('mongoose');
module.exports = model('Project', new Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  tech: [String],
  liveUrl: String,
  repoUrl: String,
  createdAt: { type: Date, default: Date.now }
}));
