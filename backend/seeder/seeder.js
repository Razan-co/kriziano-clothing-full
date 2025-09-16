const connectDb = require('../config/connectDb')
const Product = require('../models/productModel')
const prodData = require('../other/dummyProducts.json')
require('dotenv').config()

connectDb()

const seed = async () => {
    try {
        await Product.deleteMany()
        console.log("Product deleted successfully")
        for (const p of prodData) {
            await Product.create(p)
            console.log(`%cproduct ${p.name} added to database`, 'color: yellow; font-weight: bold;')
        }
        console.log("All products inserted")
        process.exit(0) 
    } catch (error) {
        console.error("Error:", error)
        process.exit(1) 
    }
}

seed()
