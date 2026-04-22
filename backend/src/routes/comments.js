const express = require('express');
const router = express.Router();
const Comment = require('../models/Comment');
const Bill = require('../models/Bill');
const { auth } = require('../middleware/auth');
const { validateComment } = require('../middleware/validation');

// Get comments for a bill
router.get('/bill/:billId', async (req, res) => {
  try {
    const { billId } = req.params;
    const { page = 1, limit = 20 } = req.query;

    const comments = await Comment.find({
      bill: billId,
      parentComment: null,
      isDeleted: false
    })
      .populate('replies')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await Comment.countDocuments({
      bill: billId,
      parentComment: null,
      isDeleted: false
    });

    res.json({
      success: true,
      comments,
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
      message: 'Failed to fetch comments'
    });
  }
});

// Add comment
router.post('/', auth, validateComment, async (req, res) => {
  try {
    const { content, billId, parentCommentId, isAnonymous } = req.body;

    if (!content || !billId) {
      return res.status(400).json({
        success: false,
        message: 'Content and billId are required'
      });
    }

    const comment = new Comment({
      content,
      author: req.userId,
      authorName: isAnonymous ? 'Anonymous' : req.user.name,
      bill: billId,
      parentComment: parentCommentId || null,
      isAnonymous
    });

    await comment.save();

    // Add to bill's comments
    await Bill.findByIdAndUpdate(billId, {
      $push: { comments: comment._id }
    });

    // If it's a reply, add to parent comment
    if (parentCommentId) {
      await Comment.findByIdAndUpdate(parentCommentId, {
        $push: { replies: comment._id }
      });
    }

    res.status(201).json({
      success: true,
      message: 'Comment added successfully',
      comment
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to add comment'
    });
  }
});

// Like/Unlike comment
router.post('/:id/like', auth, async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: 'Comment not found'
      });
    }

    const userLikedIndex = comment.likedBy.indexOf(req.userId);

    if (userLikedIndex === -1) {
      // Like
      comment.likedBy.push(req.userId);
      comment.likes += 1;
    } else {
      // Unlike
      comment.likedBy.splice(userLikedIndex, 1);
      comment.likes -= 1;
    }

    await comment.save();

    res.json({
      success: true,
      message: userLikedIndex === -1 ? 'Comment liked' : 'Comment unliked',
      likes: comment.likes,
      isLiked: userLikedIndex === -1
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to like comment'
    });
  }
});

// Edit comment
router.put('/:id', auth, async (req, res) => {
  try {
    const { content } = req.body;
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: 'Comment not found'
      });
    }

    if (comment.author.toString() !== req.userId.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to edit this comment'
      });
    }

    comment.content = content;
    comment.isEdited = true;
    await comment.save();

    res.json({
      success: true,
      message: 'Comment updated successfully',
      comment
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update comment'
    });
  }
});

// Delete comment (soft delete)
router.delete('/:id', auth, async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: 'Comment not found'
      });
    }

    if (comment.author.toString() !== req.userId.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this comment'
      });
    }

    comment.isDeleted = true;
    comment.content = '[Deleted]';
    await comment.save();

    res.json({
      success: true,
      message: 'Comment deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete comment'
    });
  }
});

// Report comment
router.post('/:id/report', auth, async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: 'Comment not found'
      });
    }

    comment.isReported = true;
    comment.reportCount += 1;

    // Auto-flag if reported more than 5 times
    if (comment.reportCount >= 5) {
      comment.isFlagged = true;
    }

    await comment.save();

    res.json({
      success: true,
      message: 'Comment reported successfully. Our team will review it.'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to report comment'
    });
  }
});

module.exports = router;
