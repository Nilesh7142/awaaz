const { body, param, validationResult } = require('express-validator');

// Middleware to handle validation errors
const handleValidationErrors = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: 'Validation failed',
            errors: errors.array()
        });
    }
    next();
};

// Auth validation rules
const validateSendOTP = [
    body('phone')
        .trim()
        .notEmpty().withMessage('Phone number is required')
        .matches(/^[6-9]\d{9}$/).withMessage('Invalid Indian phone number'),
    handleValidationErrors
];

const validateVerifyOTP = [
    body('phone')
        .trim()
        .notEmpty().withMessage('Phone number is required')
        .matches(/^[6-9]\d{9}$/).withMessage('Invalid Indian phone number'),
    body('otp')
        .trim()
        .notEmpty().withMessage('OTP is required')
        .isLength({ min: 6, max: 6 }).withMessage('OTP must be 6 digits')
        .isNumeric().withMessage('OTP must contain only numbers'),
    body('name')
        .optional()
        .trim()
        .isLength({ min: 2, max: 100 }).withMessage('Name must be 2-100 characters'),
    body('state')
        .optional()
        .trim()
        .notEmpty().withMessage('State is required for new users'),
    body('city')
        .optional()
        .trim()
        .notEmpty().withMessage('City is required for new users'),
    handleValidationErrors
];

const validateRegister = [
    body('name')
        .trim()
        .notEmpty().withMessage('Name is required')
        .isLength({ min: 2, max: 100 }).withMessage('Name must be 2-100 characters'),
    body('phone')
        .trim()
        .notEmpty().withMessage('Phone number is required')
        .matches(/^[6-9]\d{9}$/).withMessage('Invalid Indian phone number'),
    body('email')
        .optional()
        .trim()
        .isEmail().withMessage('Invalid email address'),
    body('state')
        .trim()
        .notEmpty().withMessage('State is required'),
    body('city')
        .trim()
        .notEmpty().withMessage('City is required'),
    body('password')
        .optional()
        .isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
    handleValidationErrors
];

// Bill validation rules
const validateVote = [
    param('id')
        .isMongoId().withMessage('Invalid bill ID'),
    body('vote')
        .trim()
        .notEmpty().withMessage('Vote is required')
        .isIn(['yes', 'no', 'neutral']).withMessage('Vote must be yes, no, or neutral'),
    handleValidationErrors
];

const validateCreateBill = [
    body('title')
        .trim()
        .notEmpty().withMessage('Title is required')
        .isLength({ min: 10, max: 200 }).withMessage('Title must be 10-200 characters'),
    body('summary')
        .trim()
        .notEmpty().withMessage('Summary is required')
        .isLength({ min: 50, max: 1000 }).withMessage('Summary must be 50-1000 characters'),
    body('category')
        .trim()
        .notEmpty().withMessage('Category is required')
        .isIn(['Education', 'Healthcare', 'Environment', 'Economy', 'Infrastructure', 'Security', 'Agriculture', 'Technology', 'Social Welfare', 'Other'])
        .withMessage('Invalid category'),
    body('proposedBy')
        .trim()
        .notEmpty().withMessage('Proposer name is required'),
    handleValidationErrors
];

// Comment validation rules
const validateComment = [
    body('content')
        .trim()
        .notEmpty().withMessage('Comment content is required')
        .isLength({ min: 1, max: 1000 }).withMessage('Comment must be 1-1000 characters'),
    body('billId')
        .notEmpty().withMessage('Bill ID is required')
        .isMongoId().withMessage('Invalid bill ID'),
    body('parentCommentId')
        .optional()
        .isMongoId().withMessage('Invalid parent comment ID'),
    body('isAnonymous')
        .optional()
        .isBoolean().withMessage('isAnonymous must be a boolean'),
    handleValidationErrors
];

// User profile validation
const validateUpdateProfile = [
    body('name')
        .optional()
        .trim()
        .isLength({ min: 2, max: 100 }).withMessage('Name must be 2-100 characters'),
    body('email')
        .optional()
        .trim()
        .isEmail().withMessage('Invalid email address'),
    body('state')
        .optional()
        .trim()
        .notEmpty().withMessage('State cannot be empty'),
    body('city')
        .optional()
        .trim()
        .notEmpty().withMessage('City cannot be empty'),
    handleValidationErrors
];

module.exports = {
    validateSendOTP,
    validateVerifyOTP,
    validateRegister,
    validateVote,
    validateCreateBill,
    validateComment,
    validateUpdateProfile,
    handleValidationErrors
};
