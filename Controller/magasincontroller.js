const Magasin = require('../Model/magasinmodel');

async function getAllMagasins(req, res) {
    console.log("Fetching all magasins");
}
async function createMagasin(req, res) {
    console.log("Creating a new magasin");
}
async function getMagasinById(req, res) {
    console.log("Fetching magasin by ID");
}
async function updateMagasin(req, res) {
    console.log("Updating magasin by ID");
}
async function deleteMagasin(req, res) {
    console.log("Deleting magasin by ID");
}               
module.exports = {
    getAllMagasins,
    createMagasin,      
    getMagasinById,
    updateMagasin,
    deleteMagasin
};