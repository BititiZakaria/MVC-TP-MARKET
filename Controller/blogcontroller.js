const Blog = require('../Model/blogmodel');

async function getAllBlogs(req, res) {
    console.log("Fetching all blogs");
}
async function createBlog(req, res) {
    console.log("Creating a new blog");
}       
async function getBlogById(req, res) {
    console.log("Fetching blog by ID");
}
async function updateBlog(req, res) {
    console.log("Updating blog by ID");
}
async function deleteBlog(req, res) {
    console.log("Deleting blog by ID");
}       
module.exports = {
    getAllBlogs,
    createBlog,
    getBlogById,
    updateBlog,
    deleteBlog
};