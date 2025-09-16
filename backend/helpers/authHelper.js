const crypto = require('crypto')

export const getOtp = (length=4) => {
    if (length === 4) {
        const otp = crypto.randomInt(1000, 9999)
        return otp
    } else {
        const otp = crypto.randomInt(100000, 999999)
        return otp
    }
}