const express = require('express');
const app = express.Router();
const Controller = require('../Controller/usercontroller');

app.get('/users', Controller.getAllUsers);
app.post('/users', Controller.createUser);
app.get('/users/:id', Controller.getUserById);  
app.put('/users/:id', Controller.updateUser);
app.delete('/users/:id', Controller.deleteUser);    
module.exports = app;