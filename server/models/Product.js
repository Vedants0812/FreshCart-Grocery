// ============================================================
// FreshCart — Product Model
// Agent 2: Backend Data Layer
// ============================================================

const seedProducts = require('../data/products');

// In-memory product store (initialized from seed data)
let products = [...seedProducts];

const ProductModel = {
  /** Get all products, optionally filtered by category and/or search term */
  getAll({ category, search } = {}) {
    let result = [...products];

    if (category && category !== 'All') {
      result = result.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }

    return result;
  },

  /** Get a single product by ID */
  getById(id) {
    return products.find(p => p.id === parseInt(id)) || null;
  },

  /** Get all unique categories */
  getCategories() {
    return [...new Set(products.map(p => p.category))];
  },

  /** Decrease stock when an order is placed */
  decreaseStock(productId, quantity) {
    const product = products.find(p => p.id === parseInt(productId));
    if (product) {
      product.stock = Math.max(0, product.stock - quantity);
      if (product.stock === 0) product.inStock = false;
    }
  }
};

module.exports = ProductModel;
