const asyncHandler = require('express-async-handler');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const Coupon = require('../models/Coupon');

const TAX_RATE = 0.075; // 7.5% flat VAT-style tax used for order summary estimates
const FREE_SHIPPING_THRESHOLD = 100;
const FLAT_SHIPPING_FEE = 7.99;

// Builds a full cart summary (items with live product data + pricing breakdown)
const buildCartSummary = async (cart) => {
  const items = [];
  let itemsPrice = 0;

  for (const item of cart.items) {
    const product = await Product.findById(item.product);
    if (!product) continue;
    const lineTotal = product.price * item.quantity;
    itemsPrice += lineTotal;
    items.push({
      _id: item._id,
      product: {
        _id: product._id,
        name: product.name,
        slug: product.slug,
        image: product.images[0],
        price: product.price,
        stock: product.stock
      },
      quantity: item.quantity,
      variant: item.variant,
      lineTotal
    });
  }

  let discountAmount = 0;
  let couponError = null;

  if (cart.couponCode) {
    const coupon = await Coupon.findOne({ code: cart.couponCode, active: true });
    if (coupon && coupon.expiresAt > Date.now() && itemsPrice >= coupon.minPurchase) {
      discountAmount =
        coupon.discountType === 'percentage' ? (itemsPrice * coupon.discountValue) / 100 : coupon.discountValue;
      if (coupon.maxDiscount) discountAmount = Math.min(discountAmount, coupon.maxDiscount);
    } else {
      couponError = 'Coupon is no longer valid';
    }
  }

  const shippingPrice = itemsPrice === 0 || itemsPrice >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING_FEE;
  const taxPrice = Math.round((itemsPrice - discountAmount) * TAX_RATE * 100) / 100;
  const totalPrice = Math.max(0, itemsPrice - discountAmount) + shippingPrice + taxPrice;

  return {
    items,
    couponCode: cart.couponCode,
    couponError,
    itemsPrice: Math.round(itemsPrice * 100) / 100,
    discountAmount: Math.round(discountAmount * 100) / 100,
    shippingPrice,
    taxPrice,
    totalPrice: Math.round(totalPrice * 100) / 100
  };
};

// @desc    Get current user's cart
// @route   GET /api/cart
// @access  Private
const getCart = asyncHandler(async (req, res) => {
  let cart = await Cart.findOne({ user: req.user._id });
  if (!cart) cart = await Cart.create({ user: req.user._id, items: [] });
  const summary = await buildCartSummary(cart);
  res.json({ success: true, cart: summary });
});

// @desc    Add item to cart
// @route   POST /api/cart/items
// @access  Private
const addItemToCart = asyncHandler(async (req, res) => {
  const { productId, quantity = 1, variant = {} } = req.body;

  const product = await Product.findById(productId);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  if (product.stock < quantity) {
    res.status(400);
    throw new Error('Not enough stock available');
  }

  let cart = await Cart.findOne({ user: req.user._id });
  if (!cart) cart = await Cart.create({ user: req.user._id, items: [] });

  const existingItem = cart.items.find(
    (i) => i.product.toString() === productId && JSON.stringify(i.variant) === JSON.stringify(variant)
  );

  if (existingItem) {
    existingItem.quantity += Number(quantity);
  } else {
    cart.items.push({ product: productId, quantity, variant });
  }

  await cart.save();
  const summary = await buildCartSummary(cart);
  res.status(201).json({ success: true, cart: summary });
});

// @desc    Update cart item quantity
// @route   PUT /api/cart/items/:itemId
// @access  Private
const updateCartItem = asyncHandler(async (req, res) => {
  const { quantity } = req.body;
  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) {
    res.status(404);
    throw new Error('Cart not found');
  }

  const item = cart.items.id(req.params.itemId);
  if (!item) {
    res.status(404);
    throw new Error('Cart item not found');
  }

  if (quantity <= 0) {
    cart.items.pull(req.params.itemId);
  } else {
    item.quantity = quantity;
  }

  await cart.save();
  const summary = await buildCartSummary(cart);
  res.json({ success: true, cart: summary });
});

// @desc    Remove item from cart
// @route   DELETE /api/cart/items/:itemId
// @access  Private
const removeCartItem = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) {
    res.status(404);
    throw new Error('Cart not found');
  }
  cart.items.pull(req.params.itemId);
  await cart.save();
  const summary = await buildCartSummary(cart);
  res.json({ success: true, cart: summary });
});

// @desc    Apply a coupon code to the cart
// @route   POST /api/cart/coupon
// @access  Private
const applyCoupon = asyncHandler(async (req, res) => {
  const { code } = req.body;
  const coupon = await Coupon.findOne({ code: code?.toUpperCase(), active: true });

  if (!coupon || coupon.expiresAt < Date.now()) {
    res.status(400);
    throw new Error('Invalid or expired coupon code');
  }

  if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) {
    res.status(400);
    throw new Error('This coupon has reached its usage limit');
  }

  const cart = await Cart.findOne({ user: req.user._id });
  cart.couponCode = coupon.code;
  await cart.save();

  const summary = await buildCartSummary(cart);
  res.json({ success: true, cart: summary });
});

// @desc    Remove coupon from cart
// @route   DELETE /api/cart/coupon
// @access  Private
const removeCoupon = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id });
  cart.couponCode = null;
  await cart.save();
  const summary = await buildCartSummary(cart);
  res.json({ success: true, cart: summary });
});

// @desc    Clear cart entirely
// @route   DELETE /api/cart
// @access  Private
const clearCart = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id });
  if (cart) {
    cart.items = [];
    cart.couponCode = null;
    await cart.save();
  }
  res.json({ success: true, message: 'Cart cleared' });
});

module.exports = { getCart, addItemToCart, updateCartItem, removeCartItem, applyCoupon, removeCoupon, clearCart, buildCartSummary };
