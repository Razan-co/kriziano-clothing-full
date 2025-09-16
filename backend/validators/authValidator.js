const { body, validationResult } = require('express-validator')

const validate = validations => {
    return async (req, res, next) => {
        await Promise.all(validations.map(validation => validation.run(req)))
        const errors = validationResult(req)
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array().map(e => e.msg) })
        }
        next()
    }
}

exports.signupValidator = validate([
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    body('phone')
        .notEmpty()
        .withMessage('Phone number is required')
        .isMobilePhone()
        .withMessage('Valid phone number is required'),
])

exports.loginValidator = validate([
    // body('email').isEmail().withMessage('Valid email is required'),
    // body('password').notEmpty().withMessage('Password is required'),
    body('phone').notEmpty().withMessage('Phone number is required').isMobilePhone().withMessage('Valid phone number is required'),
])

exports.otpValidator = validate([
    // body('email').isEmail().withMessage('Valid email is required'),
    // body('password').notEmpty().withMessage('Password is required'),
    body('otp').notEmpty().withMessage('Otp number is required')
])

exports.changePasswordValidator = validate([
    body('currentPassword').notEmpty().withMessage('Current password is required'),
    body('newPassword').isLength({ min: 6 }).withMessage('New password must be at least 6 characters'),
])

exports.forgetPasswordValidator = validate([
    body('email').isEmail().withMessage('Valid email is required'),
])

exports.updateProfileValidator = validate([
    body('name').optional().notEmpty().withMessage('Name cannot be empty'),
    body('email').optional().isEmail().withMessage('Valid email is required'),
])
