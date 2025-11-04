const Commande = require('../Model/commandemodel');




async function getAllCommandes(req, res) {
    console.log("Fetching all commandes");
}

async function createCommande(req, res) {
    console.log("Creating a new commande");
}

async function getCommandeById(req, res) {
    console.log("Fetching commande by ID");
}

async function updateCommande(req, res) {
    console.log("Updating commande by ID");
}

async function deleteCommande(req, res) {
    console.log("Deleting commande by ID");
}
module.exports = {
    getAllCommandes,
    createCommande,
    getCommandeById,
    updateCommande,
    deleteCommande
};