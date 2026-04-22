const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { auth } = require('../middleware/auth');
const rateLimit = require('express-rate-limit');
const { validateSendOTP, validateVerifyOTP, validateRegister } = require('../middleware/validation');

// Rate limiter for OTP requests
const otpLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5, // 5 requests per hour per IP
  message: { success: false, message: 'Too many OTP requests. Please try again later.' },
  skipSuccessfulRequests: false,
});

// Generate OTP (In production, use SMS service like Twilio)
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// Send OTP
router.post('/send-otp', otpLimiter, validateSendOTP, async (req, res) => {
  try {
    const { phone } = req.body;

    if (!phone) {
      return res.status(400).json({
        success: false,
        message: 'Phone number is required'
      });
    }

    // Generate OTP
    const otp = generateOTP();
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    // Find or create user
    let user = await User.findOne({ phone });

    if (user) {
      user.otp = { code: otp, expiresAt: otpExpiry };
      await user.save();
    } else {
      // Store OTP temporarily (in production, use Redis or similar)
      // For now, we'll create a temp entry
    }

    // In production, send OTP via SMS service
    console.log(`📱 OTP for ${phone}: ${otp}`);

    res.json({
      success: true,
      message: 'OTP sent successfully',
      // Remove this in production:
      otp: process.env.NODE_ENV === 'development' ? otp : undefined
    });
  } catch (error) {
    console.error('Send OTP Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to send OTP'
    });
  }
});

// TEMPORARY: Mock login for testing without MongoDB
router.post('/login-mock', async (req, res) => {
  try {
    const { identifier, password } = req.body;

    // Mock user data
    if ((identifier === 'test@example.com' || identifier === '9876543210') && password === 'password123') {
      const mockUser = {
        id: '507f1f77bcf86cd799439011',
        name: 'Ravi Rajhans',
        phone: '9876543210',
        email: 'test@example.com',
        state: 'Delhi',
        city: 'New Delhi',
        role: 'user'
      };

      const token = jwt.sign(
        { userId: mockUser.id },
        process.env.JWT_SECRET || 'fallback-secret',
        { expiresIn: '30d' }
      );

      return res.json({
        success: true,
        message: 'Login successful (MOCK)',
        token,
        user: mockUser
      });
    }

    return res.status(401).json({
      success: false,
      message: 'Invalid credentials'
    });
  } catch (error) {
    console.error('Mock Login Error:', error);
    res.status(500).json({
      success: false,
      message: 'Login failed'
    });
  }
});

// Login with password
router.post('/login', async (req, res) => {
  try {
    const { identifier, password } = req.body; // identifier can be email or phone

    if (!identifier || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email/phone and password'
      });
    }

    // Find user by email or phone
    const user = await User.findOne({
      $or: [{ email: identifier.toLowerCase() }, { phone: identifier }]
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // Check if user has a password set (might be OTP only user)
    if (!user.password) {
      return res.status(400).json({
        success: false,
        message: 'This account uses OTP login. Please use "Login with OTP".'
      });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    if (user.isSuspended) {
      return res.status(403).json({
        success: false,
        message: 'Account suspended',
        reason: user.suspensionReason
      });
    }

    // Generate JWT
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '30d' }
    );

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        phone: user.phone,
        email: user.email,
        state: user.state,
        city: user.city,
        profilePhoto: user.profilePhoto,
        role: user.role
      }
    });

  } catch (error) {
    console.error('Login Error:', error);
    res.status(500).json({
      success: false,
      message: 'Login failed'
    });
  }
});

// Verify OTP and Login/Register
router.post('/verify-otp', validateVerifyOTP, async (req, res) => {
  try {
    const { phone, otp, name, state, city } = req.body;

    if (!phone || !otp) {
      return res.status(400).json({
        success: false,
        message: 'Phone and OTP are required'
      });
    }

    let user = await User.findOne({ phone });

    // Validate OTP
    const isValidOTP = user?.otp?.code === otp && user?.otp?.expiresAt > new Date();

    if (!isValidOTP) {
      return res.status(400).json({
        success: false,
        message: 'Invalid or expired OTP'
      });
    }

    // Create new user if doesn't exist
    if (!user) {
      if (!name || !state || !city) {
        return res.status(400).json({
          success: false,
          message: 'Name, state, and city are required for new users',
          isNewUser: true
        });
      }

      user = new User({
        phone,
        name,
        state,
        city,
        isVerified: true
      });
      await user.save();
    } else {
      // Clear OTP and mark verified
      user.otp = undefined;
      user.isVerified = true;
      await user.save();
    }

    // Generate JWT
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '30d' }
    );

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        phone: user.phone,
        email: user.email,
        state: user.state,
        city: user.city,
        profilePhoto: user.profilePhoto,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Verify OTP Error:', error);
    res.status(500).json({
      success: false,
      message: 'Verification failed'
    });
  }
});

// Register new user
router.post('/register', validateRegister, async (req, res) => {
  try {
    const { name, phone, email, state, city, password } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ phone });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'Phone number already registered'
      });
    }

    // Hash password if provided
    let hashedPassword;
    if (password) {
      hashedPassword = await bcrypt.hash(password, 10);
    }

    const user = new User({
      name,
      phone,
      email,
      state,
      city,
      password: hashedPassword,
      isVerified: false
    });

    await user.save();

    // Generate OTP for verification
    const otp = generateOTP();
    user.otp = {
      code: otp,
      expiresAt: new Date(Date.now() + 10 * 60 * 1000)
    };
    await user.save();

    console.log(`📱 OTP for ${phone}: ${otp}`);

    res.status(201).json({
      success: true,
      message: 'Registration successful. Please verify OTP.',
      otp: process.env.NODE_ENV === 'development' ? otp : undefined
    });
  } catch (error) {
    console.error('Register Error:', error);
    res.status(500).json({
      success: false,
      message: 'Registration failed'
    });
  }
});

// Get current user profile
router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-password -otp');
    res.json({
      success: true,
      user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to get user profile'
    });
  }
});

// Logout (client-side just removes token)
router.post('/logout', auth, (req, res) => {
  res.json({
    success: true,
    message: 'Logged out successfully'
  });
});

module.exports = router;
