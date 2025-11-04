const mongoose = require('mongoose');
const magasinSchema = new mongoose.Schema({
    name: { type: String, required: true },
    location: { type: String, required: true },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Magasin', magasinSchema);
   