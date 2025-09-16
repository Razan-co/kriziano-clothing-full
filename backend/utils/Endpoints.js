class Endpoints {
  // Auth endpoints
  static SIGNUP = '/signup'             // POST
  static LOGIN = '/login'               // POST
  static VERIFY_OTP = '/verify-otp'               // POST
  static LOGOUT = '/logout'             // POST
  static PROFILE = '/profile'           // GET
  static CHANGE_PASSWORD = '/change-password'  // PUT
  static FORGET_PASSWORD = '/forget-password'  // POST
  static UPDATE_PROFILE = '/update-profile'    // PUT

  // Product endpoints 
  static PRODUCT_LIST = '/'             // GET
  static PRODUCT_DETAIL = '/:id'        // GET
  static PRODUCT_CREATE = '/'           // POST
  static PRODUCT_UPDATE = '/:id'        // PUT
  static PRODUCT_DELETE = '/:id'        // DELETE
  static PRODUCT_CATEGORIES = '/categories'        // GET
}

module.exports = Endpoints
