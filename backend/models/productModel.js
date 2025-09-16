const mongoose = require('mongoose')

const productSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    price: { type: Number, required: true },
    category: {
        type: String,
        enum: ['men', 'women', 'kids', 'teens'],
        required: true,
    },
    tags: [{ type: String }], // e.g. 'trending', 'new-arrivals'
    size: {
        type: String,
        enum: ['XS', 'S', 'M', 'L', 'XL', 'XXL'], // example size options
        required: true,
    },
    stock: { type: Number, default: 0 },
    images: [{ type: String }], // array of image URLs or paths
}, {
    timestamps: true,
})

module.exports = mongoose.model('Product', productSchema)
