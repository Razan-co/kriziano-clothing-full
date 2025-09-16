const express = require('express')
const router = express.Router()
const authController = require('../controllers/authController')
const { protect } = require('../middlewares/authMiddleware')
const authValidator = require('../validators/authValidator')
const Endpoints = require('../utils/Endpoints')

router.post(Endpoints.SIGNUP, authValidator.signupValidator, authController.signup)
router.post(Endpoints.LOGIN, authValidator.loginValidator, authController.login)
router.post(Endpoints.VERIFY_OTP, authValidator.otpValidator, authController.verifyOtp)
router.post(Endpoints.LOGOUT, protect, authController.logout)
router.get(Endpoints.PROFILE, protect, authController.getProfile)
router.put(Endpoints.CHANGE_PASSWORD, protect, authValidator.changePasswordValidator, authController.changePassword)
router.post(Endpoints.FORGET_PASSWORD, authValidator.forgetPasswordValidator, authController.forgetPassword)
router.put(Endpoints.UPDATE_PROFILE, protect, authValidator.updateProfileValidator, authController.updateProfile)

module.exports = router
