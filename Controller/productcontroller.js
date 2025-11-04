const Product = require('../Model/productmodel');

async function getAllProducts(req, res) {
    console.log("Fetching all products");
}       
async function createProduct(req, res) {
    console.log("Creating a new product");
}
async function getProductById(req, res) {
    console.log("Fetching product by ID");
}
async function updateProduct(req, res) {
    console.log("Updating product by ID");
}
async function deleteProduct(req, res) {
    console.log("Deleting product by ID");
}
module.exports = {
    getAllProducts,
    createProduct,      
    getProductById,
    updateProduct,
    deleteProduct
};