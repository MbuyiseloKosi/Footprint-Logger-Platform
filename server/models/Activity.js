const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  category: { type: String, enum: ['food', 'transport', 'energy', 'other'], required: true },
  activityName: { type: String, required: true },
  co2Value: { type: Number, required: true },
  quantity: { type: Number, default: 1 },
  totalEmissions: { type: Number, required: true },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Activity', activitySchema);