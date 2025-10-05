const productModal = require('../models/product.js');

async function createProduct(req, res){
    const body = req.body

     await productModal.create({
        product_name: body.product_name,
        product_price : body.product_price,
        isInStock: body.isInStock,
        category : body.category
     })

     res.status(201).json({message: 'Product Created'})
}

module.exports = { createProduct }