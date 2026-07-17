const express = require('express');
const router = express.Router();
const {
  getProducts, getSearchSuggestions, getProductByIdOrSlug,
  createProduct, updateProduct, deleteProduct,
  bulkDeleteProducts, bulkUpdateProducts, getLowStockProducts,
  getProductReviews, createProductReview
} = require('../controllers/productController');
const { protect, admin } = require('../middleware/auth');

router.get('/', getProducts);
router.get('/suggestions', getSearchSuggestions);
router.get('/low-stock', protect, admin, getLowStockProducts);
router.post('/bulk-delete', protect, admin, bulkDeleteProducts);
router.post('/bulk-update', protect, admin, bulkUpdateProducts);
router.post('/', protect, admin, createProduct);

router.get('/:idOrSlug', getProductByIdOrSlug);
router.put('/:id', protect, admin, updateProduct);
router.delete('/:id', protect, admin, deleteProduct);

router.get('/:id/reviews', getProductReviews);
router.post('/:id/reviews', protect, createProductReview);

module.exports = router;
