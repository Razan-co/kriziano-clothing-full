const Product = require('../models/Product')

class ApiFeatures {
  constructor(query, queryStr) {
    this.query = query
    this.queryStr = queryStr
  }

  search() {
    const search = this.queryStr.search
      ? {
          name: {
            $regex: this.queryStr.search,
            $options: 'i',
          },
        }
      : {}

    this.query = this.query.find({ ...search })
    return this
  }

  filter() {
    const queryCopy = { ...this.queryStr }

    // Fields to remove that are not part of filtering
    const removeFields = ['search', 'page', 'limit']

    removeFields.forEach(key => delete queryCopy[key])

    // Category filter
    if (queryCopy.category) {
      const category = queryCopy.category.split(',').map(cat => cat.trim())
      queryCopy.category = { $in: category }
    }

    // Tag filter
    if (queryCopy.tag) {
      const tags = queryCopy.tag.split(',').map(t => t.trim())
      queryCopy.tags = { $in: tags }
      delete queryCopy.tag
    }

    this.query = this.query.find(queryCopy)
    return this
  }

  pagination(resultPerPage = 8) {
    const currentPage = Number(this.queryStr.page) || 1
    const skip = resultPerPage * (currentPage - 1)
    this.query = this.query.limit(resultPerPage).skip(skip)
    return this
  }
}

class ProductHelper {
  static async fetchProducts(queryStr) {
    const resultPerPage = parseInt(queryStr.limit) || 10

    const productQuery = Product.find()

    const apiFeature = new ApiFeatures(productQuery, queryStr)
      .search()
      .filter()
      .pagination(resultPerPage)

    const products = await apiFeature.query
    const total = await Product.countDocuments(apiFeature.query.getFilter ? apiFeature.query.getFilter() : {})

    const totalPages = Math.ceil(total / resultPerPage)

    return { products, pagination: { total, page: Number(queryStr.page) || 1, totalPages, limit: resultPerPage } }
  }
}

module.exports = ProductHelper
