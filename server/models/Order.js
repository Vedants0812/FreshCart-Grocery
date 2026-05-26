// ============================================================
// FreshCart — Order Model
// Agent 2: Backend Data Layer
// ============================================================

// In-memory order store
let orders = [];
let orderCounter = 1000;

const OrderModel = {
  /** Create a new order */
  createOrder({ items, subtotal, deliveryFee, total, customer }) {
    orderCounter++;
    const order = {
      id: `ORD-${orderCounter}`,
      items: items.map(i => ({ ...i })),
      subtotal,
      deliveryFee,
      total,
      customer,
      status: 'confirmed',
      estimatedDelivery: '30-45 mins',
      createdAt: new Date().toISOString()
    };
    orders.unshift(order); // newest first
    return order;
  },

  /** Get all orders */
  getAll() {
    return orders;
  },

  /** Get a single order by ID */
  getById(id) {
    return orders.find(o => o.id === id) || null;
  }
};

module.exports = OrderModel;
