const express = require('express');
const router = express.Router();
const Alert = require('../models/Alert');
const { adminAuth } = require('../middleware/auth');

// Get all active alerts
router.get('/', async (req, res) => {
  try {
    const { type, severity, category, state, active = 'true' } = req.query;
    
    const query = {};
    if (type) query.type = type;
    if (severity) query.severity = severity;
    if (category) query.category = category;
    if (active === 'true') query.isActive = true;
    if (state) query['affectedAreas.state'] = state;

    const alerts = await Alert.find(query)
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      alerts
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Failed to fetch alerts' 
    });
  }
});

// Get single alert
router.get('/:id', async (req, res) => {
  try {
    const alert = await Alert.findById(req.params.id);

    if (!alert) {
      return res.status(404).json({ 
        success: false, 
        message: 'Alert not found' 
      });
    }

    res.json({
      success: true,
      alert
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Failed to fetch alert' 
    });
  }
});

// Create alert (Admin only)
router.post('/', adminAuth, async (req, res) => {
  try {
    const alert = new Alert(req.body);
    await alert.save();

    res.status(201).json({
      success: true,
      message: 'Alert created successfully',
      alert
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Failed to create alert' 
    });
  }
});

// Update alert (Admin only)
router.put('/:id', adminAuth, async (req, res) => {
  try {
    const alert = await Alert.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!alert) {
      return res.status(404).json({ 
        success: false, 
        message: 'Alert not found' 
      });
    }

    res.json({
      success: true,
      message: 'Alert updated successfully',
      alert
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Failed to update alert' 
    });
  }
});

// Delete alert (Admin only)
router.delete('/:id', adminAuth, async (req, res) => {
  try {
    const alert = await Alert.findByIdAndDelete(req.params.id);

    if (!alert) {
      return res.status(404).json({ 
        success: false, 
        message: 'Alert not found' 
      });
    }

    res.json({
      success: true,
      message: 'Alert deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Failed to delete alert' 
    });
  }
});

module.exports = router;
