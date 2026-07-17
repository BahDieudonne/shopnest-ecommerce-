const express = require('express');
const router = express.Router();
const {
  getCategories, getCategoryBySlug, createCategory, updateCategory, deleteCategory
} = require('../controllers/categoryController');
const { protect, admin } = require('../middleware/auth');

router.get('/', getCategories);
router.post('/', protect, admin, createCategory);
router.get('/:slug', getCategoryBySlug);
router.put('/:id', protect, admin, updateCategory);
router.delete('/:id', protect, admin, deleteCategory);

module.exports = router;
