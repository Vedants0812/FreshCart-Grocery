// ============================================================
// FreshCart — Cart Routes
// Agent 2: Backend API Layer
// ============================================================

const express = require('express');
const router = express.Router();
const CartModel = require('../models/Cart');

// GET /api/cart — get current cart
router.get('/', (req, res) => {
  const cart = CartModel.getCart();
  res.json({ success: true, data: cart });
});

// POST /api/cart — add item to cart
router.post('/', (req, res) => {
  const { productId, name, price, emoji, unit } = req.body;

  if (!productId || !name || !price) {
    return res.status(400).json({
      success: false,
      message: 'productId, name, and price are required'
    });
  }

  const cart = CartModel.addItem({ productId, name, price, emoji, unit });
  res.status(201).json({ success: true, data: cart });
});

// PUT /api/cart/:productId — update quantity
router.put('/:productId', (req, res) => {
  const { quantity } = req.body;

  if (quantity === undefined) {
    return res.status(400).json({
      success: false,
      message: 'quantity is required'
    });
  }

  const cart = CartModel.updateQuantity(req.params.productId, quantity);
  if (!cart) {
    return res.status(404).json({ success: false, message: 'Item not found in cart' });
  }

  res.json({ success: true, data: cart });
});

// DELETE /api/cart/:productId — remove item
router.delete('/:productId', (req, res) => {
  const cart = CartModel.removeItem(req.params.productId);
  res.json({ success: true, data: cart });
});

// DELETE /api/cart — clear entire cart
router.delete('/', (req, res) => {
  const cart = CartModel.clearCart();
  res.json({ success: true, data: cart });
});

module.exports = router;
