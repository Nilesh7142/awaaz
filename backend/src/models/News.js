const mongoose = require('mongoose');

const newsSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  content: {
    type: String,
    required: true
  },
  summary: {
    type: String
  },
  source: {
    type: String,
    required: true
  },
  sourceUrl: {
    type: String
  },
  image: {
    type: String
  },
  category: {
    type: String,
    enum: ['Politics', 'Economy', 'Education', 'Healthcare', 'Environment', 'Technology', 'Sports', 'International', 'Local', 'Other'],
    default: 'Other'
  },
  tags: [{
    type: String
  }],
  publishedAt: {
    type: Date,
    default: Date.now
  },
  isBreaking: {
    type: Boolean,
    default: false
  },
  featured: {
    type: Boolean,
    default: false
  },
  views: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('News', newsSchema);
