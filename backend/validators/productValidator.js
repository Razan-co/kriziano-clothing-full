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

exports.createProductValidator = validate([
  body('name').notEmpty().withMessage('Product name is required'),
  body('price').isFloat({ gt: 0 }).withMessage('Product price must be greater than zero'),
  body('category')
    .notEmpty()
    .withMessage('Category is required')
    .isIn(['men', 'women', 'kids', 'teens'])
    .withMessage('Category must be one of men, women, kids, teens'),
  body('stock').optional().isInt({ min: 0 }).withMessage('Stock cannot be negative'),
  body('tags').optional().isArray().withMessage('Tags must be an array of strings'),
])

exports.updateProductValidator = validate([
  body('name').optional().notEmpty().withMessage('Product name cannot be empty'),
  body('price').optional().isFloat({ gt: 0 }).withMessage('Product price must be greater than zero'),
  body('category')
    .optional()
    .isIn(['men', 'women', 'kids', 'teens'])
    .withMessage('Category must be one of men, women, kids, teens'),
  body('stock').optional().isInt({ min: 0 }).withMessage('Stock cannot be negative'),
  body('tags').optional().isArray().withMessage('Tags must be an array of strings'),
])
