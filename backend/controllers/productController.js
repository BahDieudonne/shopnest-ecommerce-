const asyncHandler = require('express-async-handler');
const Product = require('../models/Product');
const Category = require('../models/Category');
const InventoryLog = require('../models/InventoryLog');
const Review = require('../models/Review');

// @desc    Get all products with filtering, search, sorting, pagination
// @route   GET /api/products
// @access  Public
const getProducts = asyncHandler(async (req, res) => {
  const {
    keyword,
    category,
    brand,
    minPrice,
    maxPrice,
    minRating,
    sort,
    page = 1,
    limit = 12,
    featured,
    bestSeller,
    newArrival,
    flashSale
  } = req.query;

  const query = { active: true };

  if (keyword) {
    query.$text = { $search: keyword };
  }

  if (category) {
    // Accept either category slug or id
    const cat = await Category.findOne({ $or: [{ slug: category }, { _id: category.match(/^[0-9a-fA-F]{24}$/) ? category : null }] });
    if (cat) query.category = cat._id;
  }

  if (brand) {
    query.brand = { $in: brand.split(',') };
  }

  if (minPrice || maxPrice) {
    query.price = {};
    if (minPrice) query.price.$gte = Number(minPrice);
    if (maxPrice) query.price.$lte = Number(maxPrice);
  }

  if (minRating) {
    query.rating = { $gte: Number(minRating) };
  }

  if (featured === 'true') query.isFeatured = true;
  if (bestSeller === 'true') query.isBestSeller = true;
  if (newArrival === 'true') query.isNewArrival = true;
  if (flashSale === 'true') query.isFlashSale = true;

  let sortOption = { createdAt: -1 };
  if (sort === 'price_asc') sortOption = { price: 1 };
  if (sort === 'price_desc') sortOption = { price: -1 };
  if (sort === 'rating') sortOption = { rating: -1 };
  if (sort === 'newest') sortOption = { createdAt: -1 };
  if (sort === 'popularity') sortOption = { numReviews: -1 };

  const pageNum = Math.max(1, Number(page));
  const limitNum = Math.max(1, Number(limit));
  const skip = (pageNum - 1) * limitNum;

  const [products, total] = await Promise.all([
    Product.find(query).populate('category', 'name slug').sort(sortOption).skip(skip).limit(limitNum),
    Product.countDocuments(query)
  ]);

  res.json({
    success: true,
    count: products.length,
    total,
    page: pageNum,
    pages: Math.ceil(total / limitNum),
    products
  });
});

// @desc    Get search suggestions (instant search, lightweight)
// @route   GET /api/products/suggestions
// @access  Public
const getSearchSuggestions = asyncHandler(async (req, res) => {
  const { keyword } = req.query;
  if (!keyword || keyword.trim().length < 1) {
    return res.json({ success: true, suggestions: [] });
  }

  const products = await Product.find({
    active: true,
    $or: [
      { name: { $regex: keyword, $options: 'i' } },
      { brand: { $regex: keyword, $options: 'i' } },
      { tags: { $regex: keyword, $options: 'i' } }
    ]
  })
    .select('name slug images price')
    .limit(8);

  res.json({ success: true, suggestions: products });
});

// @desc    Get single product by slug or id
// @route   GET /api/products/:idOrSlug
// @access  Public
const getProductByIdOrSlug = asyncHandler(async (req, res) => {
  const { idOrSlug } = req.params;
  const isObjectId = idOrSlug.match(/^[0-9a-fA-F]{24}$/);

  const product = await Product.findOne(isObjectId ? { _id: idOrSlug } : { slug: idOrSlug }).populate(
    'category',
    'name slug'
  );

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  const relatedProducts = await Product.find({
    category: product.category,
    _id: { $ne: product._id },
    active: true
  }).limit(8);

  res.json({ success: true, product, relatedProducts });
});

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
const createProduct = asyncHandler(async (req, res) => {
  const product = await Product.create(req.body);
  await InventoryLog.create({
    product: product._id,
    changeType: 'restock',
    quantityChange: product.stock,
    previousStock: 0,
    newStock: product.stock,
    note: 'Initial stock on product creation',
    changedBy: req.user._id
  });
  res.status(201).json({ success: true, product });
});

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  const previousStock = product.stock;

  Object.assign(product, req.body);
  await product.save();

  if (req.body.stock !== undefined && req.body.stock !== previousStock) {
    await InventoryLog.create({
      product: product._id,
      changeType: 'adjustment',
      quantityChange: req.body.stock - previousStock,
      previousStock,
      newStock: req.body.stock,
      note: 'Manual stock adjustment by admin',
      changedBy: req.user._id
    });
  }

  res.json({ success: true, product });
});

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  await product.deleteOne();
  res.json({ success: true, message: 'Product deleted' });
});

// @desc    Bulk delete products
// @route   POST /api/products/bulk-delete
// @access  Private/Admin
const bulkDeleteProducts = asyncHandler(async (req, res) => {
  const { ids } = req.body;
  if (!Array.isArray(ids) || ids.length === 0) {
    res.status(400);
    throw new Error('Please provide an array of product ids');
  }
  const result = await Product.deleteMany({ _id: { $in: ids } });
  res.json({ success: true, deletedCount: result.deletedCount });
});

// @desc    Bulk update products (e.g. apply discount, change category)
// @route   POST /api/products/bulk-update
// @access  Private/Admin
const bulkUpdateProducts = asyncHandler(async (req, res) => {
  const { ids, update } = req.body;
  if (!Array.isArray(ids) || ids.length === 0 || !update) {
    res.status(400);
    throw new Error('Please provide product ids and an update object');
  }
  const result = await Product.updateMany({ _id: { $in: ids } }, { $set: update });
  res.json({ success: true, modifiedCount: result.modifiedCount });
});

// @desc    Get low stock products
// @route   GET /api/products/low-stock
// @access  Private/Admin
const getLowStockProducts = asyncHandler(async (req, res) => {
  const threshold = Number(req.query.threshold) || 10;
  const products = await Product.find({ stock: { $lte: threshold }, active: true }).sort({ stock: 1 });
  res.json({ success: true, count: products.length, products });
});

// @desc    Get product reviews
// @route   GET /api/products/:id/reviews
// @access  Public
const getProductReviews = asyncHandler(async (req, res) => {
  const reviews = await Review.find({ product: req.params.id }).populate('user', 'name avatar').sort({ createdAt: -1 });
  res.json({ success: true, count: reviews.length, reviews });
});

// @desc    Create a product review
// @route   POST /api/products/:id/reviews
// @access  Private
const createProductReview = asyncHandler(async (req, res) => {
  const { rating, title, comment } = req.body;
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  const alreadyReviewed = await Review.findOne({ product: product._id, user: req.user._id });
  if (alreadyReviewed) {
    res.status(400);
    throw new Error('You have already reviewed this product');
  }

  await Review.create({
    product: product._id,
    user: req.user._id,
    name: req.user.name,
    rating: Number(rating),
    title,
    comment
  });

  const reviews = await Review.find({ product: product._id });
  product.numReviews = reviews.length;
  product.rating = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;
  await product.save();

  res.status(201).json({ success: true, message: 'Review added' });
});

module.exports = {
  getProducts,
  getSearchSuggestions,
  getProductByIdOrSlug,
  createProduct,
  updateProduct,
  deleteProduct,
  bulkDeleteProducts,
  bulkUpdateProducts,
  getLowStockProducts,
  getProductReviews,
  createProductReview
};
