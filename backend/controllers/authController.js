const User = require('../models/userModel')
const crypto = require('crypto')
const asyncError = require('../utils/asyncError')
const { ValidationError, AuthError, NotFoundError } = require('../utils/errorHandler')
const { clearCookie } = require('../utils/sendCookie')
const { sendCookie } = require('../utils/sendCookie')
const { getOtp } = require('../helpers/authHelper')
const { default: sendEmail } = require('../utils/sendEmail')



exports.signup = asyncError(async (req, res) => {
  const { name, email, password, phone } = req.body
  const userExists = await User.findOne({ email })
  if (userExists) throw new ValidationError('Email already registered')

  const user = await User.create({ name, email, password })
  sendCookie(user, 201, res)
})

// login controller
exports.login = asyncError(async (req, res) => {
  const { phone } = req.body
  const user = await User.findOne({ phone })
  if (!user) throw new AuthError('Invalid credentials')

  // mask email
  const [username, domain] = user.email.split('@')
  const masked =
    username.length > 5
      ? username.slice(0, 3) + '*'.repeat(username.length - 5) + username.slice(-2) + '@' + domain
      : username[0] + '*'.repeat(username.length - 1) + '@' + domain

  // generate otp + expiry
  const otp = getOtp()
  const expiryTime = new Date(Date.now() + 5 * 60 * 1000) // 5 min

  user.otp = otp
  user.otpExpire = expiryTime
  await user.save()

  // send email
  const emailStatus = await sendEmail({
    email: user.email,
    subject: 'Your OTP code',
    message: `Your OTP code is ${otp}`
  })

  if (emailStatus.status !== "Success") throw new ValidationError("Email OTP sending failed")

  res.status(200).json({
    message: `OTP sent to your ${masked} email`
  })
})


// verifyOtp controller
exports.verifyOtp = asyncError(async (req, res, next) => {
  const { phone, otp } = req.body
  const user = await User.findOne({ phone })
  if (!user) throw new NotFoundError('User not found')

  // check otp expiry
  if (user.otpExpire < Date.now()) {
    user.otp = null
    user.otpExpire = null
    await user.save()
    throw new ValidationError("OTP expired, please try again")
  }

  // check otp match
  if (otp !== user.otp) {
    user.otp = null
    user.otpExpire = null
    await user.save()
    throw new ValidationError("OTP verification failed, please try again")
  }

  // success → clear otp
  user.otp = null
  user.otpExpire = null
  await user.save()

  sendCookie(user, 200, res)
})


exports.getProfile = asyncError(async (req, res) => {
  const user = await User.findById(req.user._id).select('-password -resetPasswordToken -resetPasswordExpires')
  if (!user) throw new NotFoundError('User not found')
  res.json(user)
})

exports.changePassword = asyncError(async (req, res) => {
  const { currentPassword, newPassword } = req.body
  const user = await User.findById(req.user.id)
  if (!user) throw new NotFoundError('User not found')

  const isMatch = await user.matchPassword(currentPassword)
  if (!isMatch) throw new ValidationError('Current password incorrect')

  user.password = newPassword
  await user.save()
  res.json({ message: 'Password updated successfully' })
})

exports.forgetPassword = asyncError(async (req, res) => {
  const { email } = req.body
  const user = await User.findOne({ email })
  if (!user) throw new NotFoundError('User not found')

  const resetToken = crypto.randomBytes(20).toString('hex')
  user.resetPasswordToken = resetToken
  user.resetPasswordExpires = Date.now() + 3600000
  await user.save()

  res.json({ message: 'Password reset token generated', resetToken })
})

exports.updateProfile = asyncError(async (req, res) => {
  const { name, email } = req.body
  const user = await User.findById(req.user.id)
  if (!user) throw new NotFoundError('User not found')

  user.name = name || user.name
  user.email = email || user.email
  await user.save()

  res.json({ message: 'Profile updated', user: { id: user._id, name: user.name, email: user.email } })
})


exports.logout = (req, res) => {
  clearCookie(res)
}

