class ClientEndpoints {
    // static BASE_URL = process.env.NODE_ENV === 'development'
    //     ? `http://localhost:${process.env.PORT || 7777}/api`
    //     : 'https://your-production-domain.com/api'
    static BASE_URL = "http://localhost:7777/api"

    // Auth URLs
    static AUTH_BASE = `${ClientEndpoints.BASE_URL}/auth`
    static SIGNUP = `${ClientEndpoints.AUTH_BASE}/signup`           // POST, body: {name,email,password,...}
    static LOGIN = `${ClientEndpoints.AUTH_BASE}/login`             // POST, body: {phone}
    static VERIFY_OTP = `${ClientEndpoints.AUTH_BASE}/verify-otp`             // POST, body: {otp}
    static LOGOUT = `${ClientEndpoints.AUTH_BASE}/logout`           // POST, no body
    static PROFILE = `${ClientEndpoints.AUTH_BASE}/profile`         // GET, no body
    static CHANGE_PASSWORD = `${ClientEndpoints.AUTH_BASE}/change-password` // PUT, body: {currentPassword,newPassword}
    static FORGET_PASSWORD = `${ClientEndpoints.AUTH_BASE}/forget-password` // POST, body: {email}
    static UPDATE_PROFILE = `${ClientEndpoints.AUTH_BASE}/update-profile`   // PUT, body: {name,email,...}

    // Product URLs with /products prefix
    static PRODUCT_BASE = `${ClientEndpoints.BASE_URL}/products`
     static GET_PRODUCTS(page, search, category) {
        let url = `${this.PRODUCT_BASE}/?page=${page || 1}`
        if (search) url += `&search=${encodeURIComponent(search)}`
        if (category) url += `&category=${encodeURIComponent(category)}`
        return url
    }        // GET, query: {tag,category,page,limit,...}
    static PRODUCT_DETAIL = id => `${ClientEndpoints.PRODUCT_BASE}/${id}`  // GET, param: productId
    static PRODUCT_CREATE = `${ClientEndpoints.PRODUCT_BASE}/`       // POST, body: product object
    static PRODUCT_UPDATE = id => `${ClientEndpoints.PRODUCT_BASE}/${id}`  // PUT, param: productId, body: updated fields
    static PRODUCT_DELETE = id => `${ClientEndpoints.PRODUCT_BASE}/${id}`  // DELETE, param: productId
}

export default ClientEndpoints
