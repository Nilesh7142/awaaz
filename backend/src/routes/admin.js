const express = require('express');
const router = express.Router();
const Comment = require('../models/Comment');
const User = require('../models/User');
const Bill = require('../models/Bill');
const { adminAuth } = require('../middleware/auth');

// Get all reported comments
router.get('/comments/reported', adminAuth, async (req, res) => {
    try {
        const { page = 1, limit = 20 } = req.query;

        const comments = await Comment.find({
            $or: [
                { isReported: true },
                { isFlagged: true }
            ]
        })
            .populate('author', 'name phone')
            .populate('bill', 'title')
            .sort({ reportCount: -1, createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(parseInt(limit));

        const total = await Comment.countDocuments({
            $or: [
                { isReported: true },
                { isFlagged: true }
            ]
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
            message: 'Failed to fetch reported comments'
        });
    }
});

// Flag/Unflag a comment
router.put('/comments/:id/flag', adminAuth, async (req, res) => {
    try {
        const { isFlagged } = req.body;

        const comment = await Comment.findByIdAndUpdate(
            req.params.id,
            { isFlagged: isFlagged !== undefined ? isFlagged : true },
            { new: true }
        );

        if (!comment) {
            return res.status(404).json({
                success: false,
                message: 'Comment not found'
            });
        }

        res.json({
            success: true,
            message: `Comment ${isFlagged ? 'flagged' : 'unflagged'} successfully`,
            comment
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to flag comment'
        });
    }
});

// Delete comment (hard delete by admin)
router.delete('/comments/:id', adminAuth, async (req, res) => {
    try {
        const comment = await Comment.findByIdAndDelete(req.params.id);

        if (!comment) {
            return res.status(404).json({
                success: false,
                message: 'Comment not found'
            });
        }

        // Remove from bill's comments array
        await Bill.findByIdAndUpdate(comment.bill, {
            $pull: { comments: comment._id }
        });

        // Remove from parent comment's replies if it's a reply
        if (comment.parentComment) {
            await Comment.findByIdAndUpdate(comment.parentComment, {
                $pull: { replies: comment._id }
            });
        }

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

// Get platform statistics
router.get('/stats', adminAuth, async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();
        const totalBills = await Bill.countDocuments();
        const totalComments = await Comment.countDocuments({ isDeleted: false });
        const activeBills = await Bill.countDocuments({ isVotingOpen: true });
        const reportedComments = await Comment.countDocuments({ isReported: true });
        const flaggedComments = await Comment.countDocuments({ isFlagged: true });

        // Get total votes across all bills
        const billsWithVotes = await Bill.find().select('votes');
        const totalVotes = billsWithVotes.reduce((sum, bill) => {
            return sum + bill.votes.yes + bill.votes.no + bill.votes.neutral;
        }, 0);

        // Get recent activity (last 7 days)
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

        const newUsersThisWeek = await User.countDocuments({
            createdAt: { $gte: sevenDaysAgo }
        });

        const newBillsThisWeek = await Bill.countDocuments({
            createdAt: { $gte: sevenDaysAgo }
        });

        res.json({
            success: true,
            stats: {
                users: {
                    total: totalUsers,
                    newThisWeek: newUsersThisWeek
                },
                bills: {
                    total: totalBills,
                    active: activeBills,
                    newThisWeek: newBillsThisWeek
                },
                votes: {
                    total: totalVotes
                },
                comments: {
                    total: totalComments,
                    reported: reportedComments,
                    flagged: flaggedComments
                }
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch statistics'
        });
    }
});

// Suspend/Unsuspend user
router.put('/users/:id/suspend', adminAuth, async (req, res) => {
    try {
        const { isSuspended, reason } = req.body;

        const user = await User.findByIdAndUpdate(
            req.params.id,
            {
                isSuspended: isSuspended !== undefined ? isSuspended : true,
                suspensionReason: reason || null
            },
            { new: true }
        ).select('-password -otp');

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        res.json({
            success: true,
            message: `User ${isSuspended ? 'suspended' : 'unsuspended'} successfully`,
            user
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to update user status'
        });
    }
});

// Make user admin
router.put('/users/:id/make-admin', adminAuth, async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.params.id,
            { role: 'admin' },
            { new: true }
        ).select('-password -otp');

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        res.json({
            success: true,
            message: 'User promoted to admin successfully',
            user
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to promote user'
        });
    }
});

// Close voting on a bill
router.put('/bills/:id/close-voting', adminAuth, async (req, res) => {
    try {
        const bill = await Bill.findByIdAndUpdate(
            req.params.id,
            {
                isVotingOpen: false,
                status: 'Under Review'
            },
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
            message: 'Voting closed successfully',
            bill
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to close voting'
        });
    }
});

module.exports = router;
