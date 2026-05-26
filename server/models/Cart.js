// ============================================================
// FreshCart — Cart Model
// Agent 2: Backend Data Layer
// ============================================================

// In-memory cart (single-user for demo)
let cartItems = [];

const CartModel = {
  /** Get full cart with computed totals */
  getCart() {
    const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const deliveryFee = cartItems.length > 0 ? 3.99 : 0;
    const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    return {
      items: cartItems,
      itemCount,
      subtotal: Math.round(subtotal * 100) / 100,
      deliveryFee,
      total: Math.round((subtotal + deliveryFee) * 100) / 100
    };
  },

  /** Add an item to the cart (or increase quantity if it already exists) */
  addItem({ productId, name, price, emoji, unit }) {
    const existing = cartItems.find(item => item.productId === productId);
    if (existing) {
      existing.quantity += 1;
    } else {
      cartItems.push({ productId, name, price, emoji, unit, quantity: 1 });
    }
    return this.getCart();
  },

  /** Update the quantity of an item */
  updateQuantity(productId, quantity) {
    const item = cartItems.find(i => i.productId === parseInt(productId));
    if (!item) return null;

    if (quantity <= 0) {
      return this.removeItem(productId);
    }

    item.quantity = quantity;
    return this.getCart();
  },

  /** Remove an item from the cart */
  removeItem(productId) {
    cartItems = cartItems.filter(i => i.productId !== parseInt(productId));
    return this.getCart();
  },

  /** Clear the entire cart */
  clearCart() {
    cartItems = [];
    return this.getCart();
  },

  /** Get raw items (for order placement) */
  getItems() {
    return [...cartItems];
  }
};

module.exports = CartModel;
