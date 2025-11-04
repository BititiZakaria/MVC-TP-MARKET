const express = require('express');
const app = express.Router();
const Controller = require('../Controller/commandecontroller');

app.get('/commandes', Controller.getAllCommandes);
app.post('/commandes', Controller.createCommande);
app.get('/commandes/:id', Controller.getCommandeById);
app.put('/commandes/:id', Controller.updateCommande);
app.delete('/commandes/:id', Controller.deleteCommande);    
module.exports = app;
