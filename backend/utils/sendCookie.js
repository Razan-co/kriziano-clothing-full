const jwt = require('jsonwebtoken')

// sendCookie.js
exports.sendCookie = (user, statusCode, res) => {
  const token = jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET,
    { expiresIn: '5d' }
  )

  const options={
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 5 * 24 * 60 * 60 * 1000, // 5 days 
    }

  res .status(statusCode).cookie('token', token, options).json({
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        phone:user.phone,
        role:user.role
      }
    })
}


exports.clearCookie = (res) => {
  res .cookie('token', '', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      expires: new Date(0),
    }).json({ message: 'Logged out successfully' })
}