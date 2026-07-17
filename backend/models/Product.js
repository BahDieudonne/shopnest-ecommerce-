const mongoose = require('mongoose');
const slugify = require('slugify');

const variantSchema = new mongoose.Schema(
  {
    name: String, // e.g. "Color", "Size"
    options: [String] // e.g. ["Red", "Blue"]
  },
  { _id: false }
);

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, unique: true },
    brand: { type: String, required: true },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
    sku: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    features: [{ type: String }],
    specifications: { type: Map, of: String, default: {} },
    price: { type: Number, required: true, min: 0 },
    oldPrice: { type: Number, default: 0 },
    discountPercentage: { type: Number, default: 0 },
    stock: { type: Number, required: true, default: 0, min: 0 },
    images: {
      type: [String],
      validate: [(arr) => arr.length > 0, 'At least one product image is required']
    },
    variants: [variantSchema],
    rating: { type: Number, default: 0, min: 0, max: 5 },
    numReviews: { type: Number, default: 0 },
    isFeatured: { type: Boolean, default: false },
    isBestSeller: { type: Boolean, default: false },
    isNewArrival: { type: Boolean, default: false },
    isFlashSale: { type: Boolean, default: false },
    flashSaleEndsAt: { type: Date, default: null },
    tags: [{ type: String }],
    shippingDetails: {
      weightKg: { type: Number, default: 1 },
      freeShipping: { type: Boolean, default: true },
      estimatedDays: { type: String, default: '3-5 business days' }
    },
    availability: {
      type: String,
      enum: ['in_stock', 'out_of_stock', 'preorder'],
      default: 'in_stock'
    },
    active: { type: Boolean, default: true }
  },
  { timestamps: true }
);

productSchema.index({ name: 'text', description: 'text', brand: 'text', tags: 'text' });

productSchema.pre('save', function (next) {
  if (this.isModified('name')) {
    this.slug = slugify(this.name, { lower: true, strict: true }) + '-' + Math.floor(1000 + Math.random() * 9000);
  }
  if (this.oldPrice > 0 && this.oldPrice > this.price) {
    this.discountPercentage = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
  }
  this.availability = this.stock > 0 ? 'in_stock' : 'out_of_stock';
  next();
});

module.exports = mongoose.model('Product', productSchema);
