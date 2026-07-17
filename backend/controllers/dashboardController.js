const asyncHandler = require('express-async-handler');
const Order = require('../models/Order');
const Product = require('../models/Product');
const User = require('../models/User');
const Category = require('../models/Category');

// @desc    Get dashboard summary stats
// @route   GET /api/dashboard/summary
// @access  Private/Admin
const getSummary = asyncHandler(async (req, res) => {
  const [totalProducts, totalCustomers, paidOrders, allOrders, lowStockCount] = await Promise.all([
    Product.countDocuments({ active: true }),
    User.countDocuments({ role: 'customer' }),
    Order.find({ isPaid: true }),
    Order.countDocuments(),
    Product.countDocuments({ stock: { $lte: 10 }, active: true })
  ]);

  const totalRevenue = paidOrders.reduce((sum, o) => sum + o.totalPrice, 0);

  res.json({
    success: true,
    summary: {
      totalRevenue: Math.round(totalRevenue * 100) / 100,
      totalOrders: allOrders,
      totalProducts,
      totalCustomers,
      lowStockCount
    }
  });
});

// @desc    Get monthly sales data for charts (last 12 months)
// @route   GET /api/dashboard/monthly-sales
// @access  Private/Admin
const getMonthlySales = asyncHandler(async (req, res) => {
  const twelveMonthsAgo = new Date();
  twelveMonthsAgo.setMonth(twelveMonthsAgo.getMonth() - 11);
  twelveMonthsAgo.setDate(1);
  twelveMonthsAgo.setHours(0, 0, 0, 0);

  const results = await Order.aggregate([
    { $match: { isPaid: true, createdAt: { $gte: twelveMonthsAgo } } },
    {
      $group: {
        _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } },
        revenue: { $sum: '$totalPrice' },
        orders: { $sum: 1 }
      }
    },
    { $sort: { '_id.year': 1, '_id.month': 1 } }
  ]);

  res.json({ success: true, monthlySales: results });
});

// @desc    Get best selling products
// @route   GET /api/dashboard/best-sellers
// @access  Private/Admin
const getBestSellers = asyncHandler(async (req, res) => {
  const results = await Order.aggregate([
    { $match: { isPaid: true } },
    { $unwind: '$items' },
    {
      $group: {
        _id: '$items.product',
        name: { $first: '$items.name' },
        image: { $first: '$items.image' },
        totalSold: { $sum: '$items.quantity' },
        revenue: { $sum: { $multiply: ['$items.price', '$items.quantity'] } }
      }
    },
    { $sort: { totalSold: -1 } },
    { $limit: 10 }
  ]);

  res.json({ success: true, bestSellers: results });
});

// @desc    Get recent orders
// @route   GET /api/dashboard/recent-orders
// @access  Private/Admin
const getRecentOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 }).limit(10);
  res.json({ success: true, orders });
});

// @desc    Get top categories by revenue
// @route   GET /api/dashboard/top-categories
// @access  Private/Admin
const getTopCategories = asyncHandler(async (req, res) => {
  const results = await Order.aggregate([
    { $match: { isPaid: true } },
    { $unwind: '$items' },
    {
      $lookup: {
        from: 'products',
        localField: 'items.product',
        foreignField: '_id',
        as: 'productInfo'
      }
    },
    { $unwind: '$productInfo' },
    {
      $group: {
        _id: '$productInfo.category',
        revenue: { $sum: { $multiply: ['$items.price', '$items.quantity'] } },
        unitsSold: { $sum: '$items.quantity' }
      }
    },
    {
      $lookup: {
        from: 'categories',
        localField: '_id',
        foreignField: '_id',
        as: 'category'
      }
    },
    { $unwind: '$category' },
    { $project: { name: '$category.name', revenue: 1, unitsSold: 1 } },
    { $sort: { revenue: -1 } },
    { $limit: 8 }
  ]);

  res.json({ success: true, topCategories: results });
});

// @desc    Order status breakdown (for pie/donut chart)
// @route   GET /api/dashboard/order-status-breakdown
// @access  Private/Admin
const getOrderStatusBreakdown = asyncHandler(async (req, res) => {
  const results = await Order.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]);
  res.json({ success: true, breakdown: results });
});

module.exports = {
  getSummary,
  getMonthlySales,
  getBestSellers,
  getRecentOrders,
  getTopCategories,
  getOrderStatusBreakdown
};
