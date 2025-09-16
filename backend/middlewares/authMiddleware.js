const jwt = require('jsonwebtoken')
const User = require('../models/userModel')
const { AuthError } = require('../utils/ErrorHandler')
const asyncError = require('../utils/asyncError')

exports.protect = asyncError(async (req, res, next) => {
  const token = req.cookies.token

  if (!token)  throw new AuthError('Not authorized, token missing')
  

  const decoded = jwt.verify(token, process.env.JWT_SECRET)
  const user = await User.findById(decoded.id).select('-password')
  if (!user)  throw new AuthError('Not authorized, user not found')
  
  req.user = {_id: user._id,name:user.name,email:user.email, role: user.role }
  next()
})