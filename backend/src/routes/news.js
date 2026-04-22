const express = require('express');
const router = express.Router();
const News = require('../models/News');
const { adminAuth } = require('../middleware/auth');

// Get all news
router.get('/', async (req, res) => {
  try {
    const { category, featured, breaking, page = 1, limit = 10 } = req.query;
    
    const query = {};
    if (category) query.category = category;
    if (featured === 'true') query.featured = true;
    if (breaking === 'true') query.isBreaking = true;

    const news = await News.find(query)
      .sort({ publishedAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await News.countDocuments(query);

    res.json({
      success: true,
      news,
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
      message: 'Failed to fetch news' 
    });
  }
});

// Get single news article
router.get('/:id', async (req, res) => {
  try {
    const news = await News.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } },
      { new: true }
    );

    if (!news) {
      return res.status(404).json({ 
        success: false, 
        message: 'News article not found' 
      });
    }

    res.json({
      success: true,
      news
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Failed to fetch news article' 
    });
  }
});

// Create news (Admin only)
router.post('/', adminAuth, async (req, res) => {
  try {
    const news = new News(req.body);
    await news.save();

    res.status(201).json({
      success: true,
      message: 'News article created successfully',
      news
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Failed to create news article' 
    });
  }
});

// Update news (Admin only)
router.put('/:id', adminAuth, async (req, res) => {
  try {
    const news = await News.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!news) {
      return res.status(404).json({ 
        success: false, 
        message: 'News article not found' 
      });
    }

    res.json({
      success: true,
      message: 'News article updated successfully',
      news
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Failed to update news article' 
    });
  }
});

// Delete news (Admin only)
router.delete('/:id', adminAuth, async (req, res) => {
  try {
    const news = await News.findByIdAndDelete(req.params.id);

    if (!news) {
      return res.status(404).json({ 
        success: false, 
        message: 'News article not found' 
      });
    }

    res.json({
      success: true,
      message: 'News article deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Failed to delete news article' 
    });
  }
});

module.exports = router;
