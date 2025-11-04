const express = require('express');
const app = express.Router();
const Controller = require('../Controller/magasincontroller');

app.get('/magasins', Controller.getAllMagasins);
app.post('/magasins', Controller.createMagasin);
app.get('/magasins/:id', Controller.getMagasinById);        
app.put('/magasins/:id', Controller.updateMagasin);
app.delete('/magasins/:id', Controller.deleteMagasin);    
module.exports = app;