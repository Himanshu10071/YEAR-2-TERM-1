const express = require('express');
const productModal = require('../models/product.js');
const { createProduct } = require('../controllers/productController.js');
const router  = express.Router();


router.get('/getProduct', async (req, res) => {
    // res.send('THIS IS GET PRODUCT ROUTE');
    const productData = await productModal.find()
    res.send(productData)
})

router.post('/createproduct', createProduct)





module.exports = router;