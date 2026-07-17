const asyncHandler = require('express-async-handler');
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const Coupon = require('../models/Coupon');
const InventoryLog = require('../models/InventoryLog');
const generateOrderNumber = require('../utils/generateOrderNumber');
const sendEmail = require('../utils/sendEmail');
const { buildCartSummary } = require('./cartController');

// @desc    Create order from current cart (checkout)
// @route   POST /api/orders
// @access  Private
const createOrder = asyncHandler(async (req, res) => {
  const { shippingAddress, billingAddress, paymentMethod } = req.body;

  if (!shippingAddress || !paymentMethod) {
    res.status(400);
    throw new Error('Shipping address and payment method are required');
  }

  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart || cart.items.length === 0) {
    res.status(400);
    throw new Error('Your cart is empty');
  }

  const summary = await buildCartSummary(cart);

  // Verify stock and build order items with a stock check
  const orderItems = [];
  for (const item of summary.items) {
    const product = await Product.findById(item.product._id);
    if (!product || product.stock < item.quantity) {
      res.status(400);
      throw new Error(`Insufficient stock for ${item.product.name}`);
    }
    orderItems.push({
      product: product._id,
      name: product.name,
      image: product.images[0],
      price: product.price,
      quantity: item.quantity,
      variant: item.variant
    });
  }

  const order = await Order.create({
    orderNumber: generateOrderNumber(),
    user: req.user._id,
    items: orderItems,
    shippingAddress,
    billingAddress: billingAddress || shippingAddress,
    paymentMethod,
    itemsPrice: summary.itemsPrice,
    shippingPrice: summary.shippingPrice,
    taxPrice: summary.taxPrice,
    discountAmount: summary.discountAmount,
    couponCode: summary.couponCode,
    totalPrice: summary.totalPrice,
    status: 'pending',
    statusHistory: [{ status: 'pending', note: 'Order placed' }]
  });

  // Decrement stock and log inventory changes
  for (const item of orderItems) {
    const product = await Product.findById(item.product);
    const previousStock = product.stock;
    product.stock -= item.quantity;
    await product.save();
    await InventoryLog.create({
      product: product._id,
      changeType: 'sale',
      quantityChange: -item.quantity,
      previousStock,
      newStock: product.stock,
      note: `Sold via order ${order.orderNumber}`,
      changedBy: req.user._id
    });
  }

  // Increment coupon usage
  if (summary.couponCode) {
    await Coupon.findOneAndUpdate({ code: summary.couponCode }, { $inc: { usedCount: 1 } });
  }

  // Clear the cart after successful order
  cart.items = [];
  cart.couponCode = null;
  await cart.save();

  sendEmail({
    to: req.user.email,
    subject: `ShopNest - Order Confirmation ${order.orderNumber}`,
    html: `<p>Hi ${req.user.name},</p><p>Thank you for your order! Your order number is <b>${order.orderNumber}</b>.</p><p>Total: $${order.totalPrice.toFixed(
      2
    )}</p>`
  }).catch((err) => console.error('Email send failed:', err.message));

  res.status(201).json({ success: true, order });
});

// @desc    Get logged-in user's orders
// @route   GET /api/orders/my-orders
// @access  Private
const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ success: true, count: orders.length, orders });
});

// @desc    Get single order by id (owner or admin)
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate('user', 'name email');

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not authorized to view this order');
  }

  res.json({ success: true, order });
});

// @desc    Mark order as paid (simulated payment confirmation)
// @route   PUT /api/orders/:id/pay
// @access  Private
const markOrderAsPaid = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }
  order.isPaid = true;
  order.paidAt = Date.now();
  order.status = 'paid';
  order.statusHistory.push({ status: 'paid', note: 'Payment confirmed' });
  order.paymentResult = req.body.paymentResult || { status: 'succeeded' };
  await order.save();
  res.json({ success: true, order });
});

// @desc    Cancel an order (customer, only if still pending/paid)
// @route   PUT /api/orders/:id/cancel
// @access  Private
const cancelOrder = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }
  if (order.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not authorized');
  }
  if (!['pending', 'paid'].includes(order.status)) {
    res.status(400);
    throw new Error('This order can no longer be cancelled');
  }

  // Restock items
  for (const item of order.items) {
    const product = await Product.findById(item.product);
    if (product) {
      const previousStock = product.stock;
      product.stock += item.quantity;
      await product.save();
      await InventoryLog.create({
        product: product._id,
        changeType: 'return',
        quantityChange: item.quantity,
        previousStock,
        newStock: product.stock,
        note: `Restocked due to cancelled order ${order.orderNumber}`
      });
    }
  }

  order.status = 'cancelled';
  order.cancelledAt = Date.now();
  order.cancelReason = req.body.reason || 'Cancelled by customer';
  order.statusHistory.push({ status: 'cancelled', note: order.cancelReason });
  await order.save();

  res.json({ success: true, order });
});

// ==================== ADMIN ====================

// @desc    Get all orders (admin, with optional status filter)
// @route   GET /api/orders
// @access  Private/Admin
const getAllOrders = asyncHandler(async (req, res) => {
  const { status, page = 1, limit = 20 } = req.query;
  const query = {};
  if (status) query.status = status;

  const pageNum = Math.max(1, Number(page));
  const limitNum = Math.max(1, Number(limit));

  const [orders, total] = await Promise.all([
    Order.find(query)
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum),
    Order.countDocuments(query)
  ]);

  res.json({ success: true, count: orders.length, total, page: pageNum, pages: Math.ceil(total / limitNum), orders });
});

// @desc    Update order status (admin)
// @route   PUT /api/orders/:id/status
// @access  Private/Admin
const updateOrderStatus = asyncHandler(async (req, res) => {
  const { status, note } = req.body;
  const validStatuses = ['pending', 'paid', 'processing', 'shipped', 'delivered', 'cancelled'];

  if (!validStatuses.includes(status)) {
    res.status(400);
    throw new Error('Invalid order status');
  }

  const order = await Order.findById(req.params.id);
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  order.status = status;
  order.statusHistory.push({ status, note: note || `Status updated to ${status}` });
  if (status === 'delivered') order.deliveredAt = Date.now();
  await order.save();

  res.json({ success: true, order });
});

module.exports = {
  createOrder,
  getMyOrders,
  getOrderById,
  markOrderAsPaid,
  cancelOrder,
  getAllOrders,
  updateOrderStatus
};
