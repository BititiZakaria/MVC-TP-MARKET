const express = require('express');
const router = express.Router();
const Controller = require('../Controller/productcontroller');

router.get('/products', Controller.getAllProducts);
router.post('/products', Controller.createProduct);
router.get('/products/:id', Controller.getProductById);
router.put('/products/:id', Controller.updateProduct);
router.delete('/products/:id', Controller.deleteProduct);   
module.exports = router;