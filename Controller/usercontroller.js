const User = require('../Model/usermodel');

async function getAllUsers(req, res) {
    console.log("Fetching all users");
}       

async function createUser(req, res) {
    console.log("Creating a new user");
}   
async function getUserById(req, res) {
    console.log("Fetching user by ID");
}   
async function updateUser(req, res) {
    console.log("Updating user by ID");
}       
async function deleteUser(req, res) {
    console.log("Deleting user by ID");
}   
module.exports = {
    getAllUsers,
    createUser,         
    getUserById,
    updateUser,
    deleteUser
};