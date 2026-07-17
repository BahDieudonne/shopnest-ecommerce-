const mongoose = require('mongoose');

const inventoryLogSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    changeType: { type: String, enum: ['restock', 'sale', 'adjustment', 'return'], required: true },
    quantityChange: { type: Number, required: true }, // positive or negative
    previousStock: { type: Number, required: true },
    newStock: { type: Number, required: true },
    note: { type: String, default: '' },
    changedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('InventoryLog', inventoryLogSchema);
