const express = require('express');
const router = express.Router();
const {
  getSummary, getMonthlySales, getBestSellers, getRecentOrders, getTopCategories, getOrderStatusBreakdown
} = require('../controllers/dashboardController');
const { protect, admin } = require('../middleware/auth');

router.use(protect, admin);
router.get('/summary', getSummary);
router.get('/monthly-sales', getMonthlySales);
router.get('/best-sellers', getBestSellers);
router.get('/recent-orders', getRecentOrders);
router.get('/top-categories', getTopCategories);
router.get('/order-status-breakdown', getOrderStatusBreakdown);

module.exports = router;
