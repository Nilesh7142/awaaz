const mongoose = require('mongoose');

const billSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  summary: {
    type: String,
    required: true
  },
  fullText: {
    type: String
  },
  category: {
    type: String,
    enum: ['Education', 'Healthcare', 'Environment', 'Economy', 'Infrastructure', 'Security', 'Agriculture', 'Technology', 'Social Welfare', 'Other'],
    required: true
  },
  status: {
    type: String,
    enum: ['Proposed', 'Under Review', 'Passed', 'Rejected', 'Active'],
    default: 'Proposed'
  },
  image: {
    type: String
  },
  proposedBy: {
    type: String,
    required: true
  },
  proposedDate: {
    type: Date,
    default: Date.now
  },
  votingEndsAt: {
    type: Date
  },
  isVotingOpen: {
    type: Boolean,
    default: true
  },
  votes: {
    yes: { type: Number, default: 0 },
    no: { type: Number, default: 0 },
    neutral: { type: Number, default: 0 }
  },
  voters: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    vote: {
      type: String,
      enum: ['yes', 'no', 'neutral']
    },
    votedAt: {
      type: Date,
      default: Date.now
    }
  }],
  comments: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Comment'
  }],
  tags: [{
    type: String
  }],
  featured: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Virtual for total votes
billSchema.virtual('totalVotes').get(function () {
  return this.votes.yes + this.votes.no + this.votes.neutral;
});

// Virtual for vote percentages
billSchema.virtual('votePercentages').get(function () {
  const total = this.totalVotes;
  if (total === 0) return { yes: 0, no: 0, neutral: 0 };
  return {
    yes: Math.round((this.votes.yes / total) * 100),
    no: Math.round((this.votes.no / total) * 100),
    neutral: Math.round((this.votes.neutral / total) * 100)
  };
});

billSchema.set('toJSON', { virtuals: true });
billSchema.set('toObject', { virtuals: true });

// Indexes for performance
billSchema.index({ category: 1, createdAt: -1 });
billSchema.index({ status: 1 });
billSchema.index({ 'voters.user': 1 });
billSchema.index({ featured: 1, createdAt: -1 });

module.exports = mongoose.model('Bill', billSchema);
