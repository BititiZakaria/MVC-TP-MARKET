const express = require('express');
const app = express.Router();
const Controller = require('../Controller/blogcontroller');

app.get('/blogs', Controller.getAllBlogs);
app.post('/blogs', Controller.createBlog);
app.get('/blogs/:id', Controller.getBlogById);
app.put('/blogs/:id', Controller.updateBlog);
app.delete('/blogs/:id', Controller.deleteBlog);
module.exports = app;