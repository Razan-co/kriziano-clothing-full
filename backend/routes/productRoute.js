const express = require('express')
const router = express.Router()
const EP = require('../utils/Endpoints')
const pc = require('../controllers/productController')
const { protect } = require('../middlewares/authMiddleware')
const isAuthorized = require('../middlewares/isAuthorized')
const prodVal = require('../validators/productValidator')

router.get(EP.PRODUCT_LIST, pc.getProducts)
router.get(EP.PRODUCT_DETAIL, pc.getProductById)
router.post(EP.PRODUCT_CREATE, protect,isAuthorized('admin'), isAuthorized('admin'), prodVal.createProductValidator, pc.createProduct)
router.put(EP.PRODUCT_UPDATE, protect, prodVal.updateProductValidator, pc.updateProduct)
router.get(EP, productController.getDistinctCategories)
router.delete(EP.PRODUCT_CATEGORIES, pc.getCategories)

module.exports = router
