// ============================================================
// FreshCart — Product Routes
// Agent 2: Backend API Layer
// ============================================================

const express = require('express');
const router = express.Router();
const ProductModel = require('../models/Product');

// GET /api/products — list products (with optional filters)
router.get('/', (req, res) => {
  const { category, search } = req.query;
  const products = ProductModel.getAll({ category, search });
  res.json({ success: true, count: products.length, data: products });
});

// GET /api/products/categories — list all categories
router.get('/categories', (req, res) => {
  const categories = ProductModel.getCategories();
  res.json({ success: true, data: categories });
});

// GET /api/products/:id — get single product
router.get('/:id', (req, res) => {
  const product = ProductModel.getById(req.params.id);
  if (!product) {
    return res.status(404).json({ success: false, message: 'Product not found' });
  }
  res.json({ success: true, data: product });
});

module.exports = router;
