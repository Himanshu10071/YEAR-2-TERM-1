const mongoose = require('mongoose');

const productSchema = mongoose.Schema({
    product_name: {
        type: String,
        required: true,
    },

    product_price: {
        type: Number,
        required: true,
    },

    isInStock: {
        type: Boolean,
        required: true,
    },

    category: {
        type: String,
    }
});

const productModal = mongoose.model('product', productSchema);

module.exports = productModal;



