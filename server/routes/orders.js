// ============================================================
// FreshCart — Order Routes
// Agent 2: Backend API Layer
// ============================================================

const express = require('express');
const router = express.Router();
const OrderModel = require('../models/Order');
const CartModel = require('../models/Cart');
const ProductModel = require('../models/Product');

// POST /api/orders — place a new order
router.post('/', (req, res) => {
  const { customer } = req.body;

  if (!customer || !customer.name || !customer.phone || !customer.address) {
    return res.status(400).json({
      success: false,
      message: 'Customer name, phone, and address are required'
    });
  }

  const cart = CartModel.getCart();

  if (cart.items.length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Cart is empty — add items before placing an order'
    });
  }

  // Decrease stock for each item
  cart.items.forEach(item => {
    ProductModel.decreaseStock(item.productId, item.quantity);
  });

  // Create the order
  const order = OrderModel.createOrder({
    items: cart.items,
    subtotal: cart.subtotal,
    deliveryFee: cart.deliveryFee,
    total: cart.total,
    customer
  });

  // Clear the cart after placing the order
  CartModel.clearCart();

  res.status(201).json({ success: true, data: order });
});

// GET /api/orders — list all orders
router.get('/', (req, res) => {
  const orders = OrderModel.getAll();
  res.json({ success: true, count: orders.length, data: orders });
});

// GET /api/orders/:id — get a single order
router.get('/:id', (req, res) => {
  const order = OrderModel.getById(req.params.id);
  if (!order) {
    return res.status(404).json({ success: false, message: 'Order not found' });
  }
  res.json({ success: true, data: order });
});

module.exports = router;
