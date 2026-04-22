const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  phone: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  email: {
    type: String,
    trim: true,
    lowercase: true
  },
  password: {
    type: String,
    required: false // For OTP-based login
  },
  profilePhoto: {
    type: String,
    default: null
  },
  state: {
    type: String,
    required: true
  },
  city: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  isSuspended: {
    type: Boolean,
    default: false
  },
  suspensionReason: {
    type: String,
    default: null
  },
  otp: {
    code: String,
    expiresAt: Date
  },
  preferences: {
    notifications: {
      billUpdates: { type: Boolean, default: true },
      voteReminders: { type: Boolean, default: true },
      newsAlerts: { type: Boolean, default: true },
      comments: { type: Boolean, default: true },
      emergencyAlerts: { type: Boolean, default: true }
    },
    language: {
      type: String,
      default: 'English'
    },
    privacy: {
      hideVotingHistory: { type: Boolean, default: false },
      anonymousComments: { type: Boolean, default: false }
    }
  },
  votingHistory: [{
    bill: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Bill'
    },
    vote: {
      type: String,
      enum: ['yes', 'no', 'neutral']
    },
    votedAt: {
      type: Date,
      default: Date.now
    }
  }]
}, {
  timestamps: true
});

// Indexes for performance
userSchema.index({ phone: 1 }, { unique: true });
userSchema.index({ email: 1 }, { sparse: true });

module.exports = mongoose.model('User', userSchema);
