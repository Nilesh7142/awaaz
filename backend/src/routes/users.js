const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const User = require('../models/User');
const { auth, adminAuth } = require('../middleware/auth');
const { validateUpdateProfile } = require('../middleware/validation');

// Configure multer for file upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../uploads/profiles'));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'profile-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (extname && mimetype) {
      return cb(null, true);
    }
    cb(new Error('Only image files are allowed'));
  }
});

// Get user profile
router.get('/profile', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId)
      .select('-password -otp')
      .populate('votingHistory.bill', 'title');

    res.json({
      success: true,
      user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to get profile'
    });
  }
});

// Update user profile
router.put('/profile', auth, validateUpdateProfile, async (req, res) => {
  try {
    const { name, email, state, city, preferences } = req.body;

    const updateData = {};
    if (name) updateData.name = name;
    if (email) updateData.email = email;
    if (state) updateData.state = state;
    if (city) updateData.city = city;
    if (preferences) updateData.preferences = preferences;

    const user = await User.findByIdAndUpdate(
      req.userId,
      updateData,
      { new: true }
    ).select('-password -otp');

    res.json({
      success: true,
      message: 'Profile updated successfully',
      user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update profile'
    });
  }
});

// Upload profile photo
router.post('/profile/photo', auth, upload.single('photo'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded'
      });
    }

    const photoUrl = `/uploads/profiles/${req.file.filename}`;

    const user = await User.findByIdAndUpdate(
      req.userId,
      { profilePhoto: photoUrl },
      { new: true }
    ).select('-password -otp');

    res.json({
      success: true,
      message: 'Profile photo updated successfully',
      photoUrl,
      user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to upload photo'
    });
  }
});

// Get user voting history
router.get('/voting-history', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId)
      .populate('votingHistory.bill', 'title category status')
      .select('votingHistory');

    res.json({
      success: true,
      votingHistory: user.votingHistory
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to get voting history'
    });
  }
});

// Update notification preferences
router.put('/preferences/notifications', auth, async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.userId,
      { 'preferences.notifications': req.body },
      { new: true }
    ).select('preferences');

    res.json({
      success: true,
      message: 'Notification preferences updated',
      preferences: user.preferences
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update preferences'
    });
  }
});

// Update language preference
router.put('/preferences/language', auth, async (req, res) => {
  try {
    const { language } = req.body;

    const user = await User.findByIdAndUpdate(
      req.userId,
      { 'preferences.language': language },
      { new: true }
    ).select('preferences');

    res.json({
      success: true,
      message: 'Language preference updated',
      preferences: user.preferences
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update language'
    });
  }
});

// Get all users (Admin only)
router.get('/', adminAuth, async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;

    const users = await User.find()
      .select('-password -otp')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await User.countDocuments();

    res.json({
      success: true,
      users,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to get users'
    });
  }
});

// Delete account
router.delete('/account', auth, async (req, res) => {
  try {
    await User.findByIdAndDelete(req.userId);

    res.json({
      success: true,
      message: 'Account deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete account'
    });
  }
});

module.exports = router;
