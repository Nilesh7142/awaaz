const express = require('express');
const router = express.Router();
const Bill = require('../models/Bill');
const { auth, adminAuth } = require('../middleware/auth');
const { validateVote, validateCreateBill } = require('../middleware/validation');

// Get all bills
router.get('/', async (req, res) => {
  try {
    const { category, status, featured, page = 1, limit = 10 } = req.query;

    const query = {};
    if (category) query.category = category;
    if (status) query.status = status;
    if (featured === 'true') query.featured = true;

    const bills = await Bill.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .select('-voters');

    const total = await Bill.countDocuments(query);

    res.json({
      success: true,
      bills,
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
      message: 'Failed to fetch bills'
    });
  }
});

// Get single bill
router.get('/:id', async (req, res) => {
  try {
    const bill = await Bill.findById(req.params.id)
      .populate('comments');

    if (!bill) {
      return res.status(404).json({
        success: false,
        message: 'Bill not found'
      });
    }

    res.json({
      success: true,
      bill
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch bill'
    });
  }
});

// Vote on a bill
router.post('/:id/vote', auth, validateVote, async (req, res) => {
  try {
    const { vote } = req.body;
    const billId = req.params.id;
    const userId = req.userId;

    if (!['yes', 'no', 'neutral'].includes(vote)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid vote. Must be yes, no, or neutral'
      });
    }

    const bill = await Bill.findById(billId);
    if (!bill) {
      return res.status(404).json({
        success: false,
        message: 'Bill not found'
      });
    }

    if (!bill.isVotingOpen) {
      return res.status(400).json({
        success: false,
        message: 'Voting is closed for this bill'
      });
    }

    // Check if user already voted
    const existingVoteIndex = bill.voters.findIndex(
      v => v.user.toString() === userId.toString()
    );

    let isNewVote = false;
    let oldVote = null;

    if (existingVoteIndex !== -1) {
      // Update existing vote
      oldVote = bill.voters[existingVoteIndex].vote;

      // Only update if vote changed
      if (oldVote !== vote) {
        bill.votes[oldVote] -= 1;
        bill.votes[vote] += 1;
        bill.voters[existingVoteIndex].vote = vote;
        bill.voters[existingVoteIndex].votedAt = new Date();
      } else {
        // Same vote, no change needed
        return res.json({
          success: true,
          message: 'Vote already recorded',
          votes: bill.votes,
          totalVotes: bill.totalVotes,
          votePercentages: bill.votePercentages
        });
      }
    } else {
      // New vote
      isNewVote = true;
      bill.votes[vote] += 1;
      bill.voters.push({
        user: userId,
        vote,
        votedAt: new Date()
      });
    }

    await bill.save();

    // Update user's voting history - FIX: Check if bill exists first
    const User = require('../models/User');
    const user = await User.findById(userId);

    const existingHistoryIndex = user.votingHistory.findIndex(
      h => h.bill && h.bill.toString() === billId.toString()
    );

    if (existingHistoryIndex !== -1) {
      // Update existing history entry
      user.votingHistory[existingHistoryIndex].vote = vote;
      user.votingHistory[existingHistoryIndex].votedAt = new Date();
    } else {
      // Add new history entry
      user.votingHistory.push({
        bill: billId,
        vote,
        votedAt: new Date()
      });
    }

    await user.save();

    res.json({
      success: true,
      message: isNewVote ? 'Vote recorded successfully' : 'Vote updated successfully',
      votes: bill.votes,
      totalVotes: bill.totalVotes,
      votePercentages: bill.votePercentages,
      userVote: vote
    });
  } catch (error) {
    console.error('Vote Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to record vote'
    });
  }
});

// Get user's vote on a bill
router.get('/:id/my-vote', auth, async (req, res) => {
  try {
    const bill = await Bill.findById(req.params.id);
    if (!bill) {
      return res.status(404).json({
        success: false,
        message: 'Bill not found'
      });
    }

    const userVote = bill.voters.find(
      v => v.user.toString() === req.userId.toString()
    );

    res.json({
      success: true,
      hasVoted: !!userVote,
      vote: userVote?.vote || null
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to get vote status'
    });
  }
});

// Create bill (Admin only)
router.post('/', adminAuth, validateCreateBill, async (req, res) => {
  try {
    const bill = new Bill(req.body);
    await bill.save();

    res.status(201).json({
      success: true,
      message: 'Bill created successfully',
      bill
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to create bill'
    });
  }
});

// Update bill (Admin only)
router.put('/:id', adminAuth, async (req, res) => {
  try {
    const bill = await Bill.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!bill) {
      return res.status(404).json({
        success: false,
        message: 'Bill not found'
      });
    }

    res.json({
      success: true,
      message: 'Bill updated successfully',
      bill
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update bill'
    });
  }
});

// Delete bill (Admin only)
router.delete('/:id', adminAuth, async (req, res) => {
  try {
    const bill = await Bill.findByIdAndDelete(req.params.id);

    if (!bill) {
      return res.status(404).json({
        success: false,
        message: 'Bill not found'
      });
    }

    res.json({
      success: true,
      message: 'Bill deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete bill'
    });
  }
});

module.exports = router;
