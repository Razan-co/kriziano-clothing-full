const Product = require('../models/Product')
const asyncError = require('../utils/asyncError')
const ProductHelper = require('../helpers/productHelper')
const { NotFoundError } = require('../utils/ErrorHandler')

exports.createProduct = asyncError(async (req, res) => {
  const product = await Product.create(req.body)
  res.status(201).json({ success: true, product })
})

exports.getProducts = asyncError(async (req, res) => {
  const result = await ProductHelper.fetchProducts(req.query)
  console.log(result)
  res.json({ success: true, ...result })
})

exports.getProductById = asyncError(async (req, res) => {
  const product = await Product.findById(req.params.id)
  if (!product) throw new NotFoundError('Product not found')
  res.json({ success: true, product })
})

exports.updateProduct = asyncError(async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  })
  if (!product) throw new NotFoundError('Product not found')
  res.json({ success: true, product })
})

exports.deleteProduct = asyncError(async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id)
  if (!product) throw new NotFoundError('Product not found')
  res.json({ success: true, message: 'Product deleted' })
})

exports.getCategories = asyncError(async (req, res) => {
  const categories = await Product.distinct('category')
  res.json({ success: true, categories })
})
