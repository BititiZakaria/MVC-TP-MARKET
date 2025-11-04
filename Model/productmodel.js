const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true },
    stock: { type: Number, required: true },
    images: [{ type: String }],
    store: { type: mongose.Schema.Types.ObjectId, ref: 'Store' }

},

{ timestamps: true }


);

module.exports = mongose.model('Product', productSchema);
