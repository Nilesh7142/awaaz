const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['Emergency', 'Warning', 'Advisory', 'Info'],
    required: true
  },
  severity: {
    type: String,
    enum: ['Critical', 'High', 'Medium', 'Low'],
    default: 'Medium'
  },
  category: {
    type: String,
    enum: ['Natural Disaster', 'Health', 'Security', 'Infrastructure', 'Weather', 'Government', 'Other'],
    required: true
  },
  affectedAreas: [{
    state: String,
    cities: [String]
  }],
  image: {
    type: String
  },
  instructions: [{
    type: String
  }],
  helplineNumbers: [{
    name: String,
    number: String
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  startDate: {
    type: Date,
    default: Date.now
  },
  endDate: {
    type: Date
  },
  source: {
    type: String
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Alert', alertSchema);
