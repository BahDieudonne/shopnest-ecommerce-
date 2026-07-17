const express = require('express');
const router = express.Router();
const {
  getCart, addItemToCart, updateCartItem, removeCartItem, applyCoupon, removeCoupon, clearCart
} = require('../controllers/cartController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.get('/', getCart);
router.post('/items', addItemToCart);
router.put('/items/:itemId', updateCartItem);
router.delete('/items/:itemId', removeCartItem);
router.post('/coupon', applyCoupon);
router.delete('/coupon', removeCoupon);
router.delete('/', clearCart);

module.exports = router;
