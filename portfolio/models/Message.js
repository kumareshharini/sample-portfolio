const { Schema, model } = require('mongoose');
module.exports = model('Message', new Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  email: { type: String, required: true, trim: true, maxlength: 200 },
  body: { type: String, required: true, maxlength: 2000 },
  createdAt: { type: Date, default: Date.now }
}));
