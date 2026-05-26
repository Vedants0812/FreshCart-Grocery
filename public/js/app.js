// ============================================================
// FreshCart — Frontend Application Logic
// Agent 3 & 4: Frontend + Integration
// ============================================================

const API = '';
let currentCategory = 'All';
let cartOpen = false;

// ── Initialization ──
document.addEventListener('DOMContentLoaded', () => {
  loadProducts();
  loadCart();
  loadCategories();
  setupSearch();
  setupNavScroll();
});

// ── API Helpers ──
async function api(path, opts = {}) {
  const res = await fetch(API + path, {
    headers: { 'Content-Type': 'application/json' },
    ...opts,
    body: opts.body ? JSON.stringify(opts.body) : undefined
  });
  return res.json();
}

// ── PRODUCTS ──
async function loadProducts(search = '') {
  const params = new URLSearchParams();
  if (currentCategory !== 'All') params.set('category', currentCategory);
  if (search) params.set('search', search);
  const q = params.toString();
  const { data } = await api(`/api/products${q ? '?' + q : ''}`);
  renderProducts(data);
}

function renderProducts(products) {
  const grid = document.getElementById('products-grid');
  const empty = document.getElementById('empty-products');
  if (!products || products.length === 0) {
    grid.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }
  empty.classList.add('hidden');
  grid.innerHTML = products.map(p => `
    <div class="product-card" id="product-${p.id}">
      <div class="product-emoji-area">${p.emoji}</div>
      <div class="product-info">
        <div class="product-category">${p.category}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-desc">${p.description}</div>
        <div class="product-footer">
          <div>
            <span class="product-price">$${p.price.toFixed(2)}</span>
            <span class="product-unit">/${p.unit}</span>
          </div>
          <button class="btn-add-cart" id="add-btn-${p.id}" onclick="addToCart(${p.id}, '${p.name.replace(/'/g, "\\'")}', ${p.price}, '${p.emoji}', '${p.unit}')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14"/><path d="M5 12h14"/></svg>
            Add
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

// ── CATEGORIES ──
async function loadCategories() {
  const { data } = await api('/api/products/categories');
  const bar = document.getElementById('category-bar');
  const emojis = { Fruits:'🍎', Vegetables:'🥦', Dairy:'🧀', Bakery:'🥐', Beverages:'☕', Snacks:'🍿', 'Meat & Seafood':'🥩', Pantry:'🥫' };
  bar.innerHTML = `<button class="cat-tab active" data-category="All" onclick="filterCategory('All',this)"><span class="cat-emoji">🏪</span> All</button>`;
  data.forEach(c => {
    bar.innerHTML += `<button class="cat-tab" data-category="${c}" onclick="filterCategory('${c}',this)"><span class="cat-emoji">${emojis[c]||'📦'}</span> ${c}</button>`;
  });
}

function filterCategory(cat, el) {
  currentCategory = cat;
  document.querySelectorAll('.cat-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  loadProducts(document.getElementById('search-input').value);
}

// ── SEARCH ──
function setupSearch() {
  let timer;
  document.getElementById('search-input').addEventListener('input', (e) => {
    clearTimeout(timer);
    timer = setTimeout(() => loadProducts(e.target.value), 300);
  });
}

// ── CART ──
async function loadCart() {
  const { data } = await api('/api/cart');
  renderCart(data);
}

function renderCart(cart) {
  const badge = document.getElementById('cart-badge');
  const items = document.getElementById('cart-items');
  const empty = document.getElementById('cart-empty');
  const footer = document.getElementById('cart-footer');

  badge.textContent = cart.itemCount;
  badge.classList.toggle('show', cart.itemCount > 0);

  document.getElementById('cart-subtotal').textContent = `$${cart.subtotal.toFixed(2)}`;
  document.getElementById('cart-delivery').textContent = cart.deliveryFee > 0 ? `$${cart.deliveryFee.toFixed(2)}` : 'Free';
  document.getElementById('cart-total').textContent = `$${cart.total.toFixed(2)}`;

  if (cart.items.length === 0) {
    items.classList.add('hidden');
    empty.classList.remove('hidden');
    footer.classList.add('hidden');
    return;
  }

  empty.classList.add('hidden');
  items.classList.remove('hidden');
  footer.classList.remove('hidden');

  items.innerHTML = cart.items.map(item => `
    <div class="cart-item">
      <div class="cart-item-emoji">${item.emoji}</div>
      <div class="cart-item-details">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">$${item.price.toFixed(2)} / ${item.unit}</div>
        <div class="cart-item-controls">
          <button class="qty-btn" onclick="updateCartItem(${item.productId}, ${item.quantity - 1})">−</button>
          <span class="cart-item-qty">${item.quantity}</span>
          <button class="qty-btn" onclick="updateCartItem(${item.productId}, ${item.quantity + 1})">+</button>
          <button class="cart-item-remove" onclick="removeCartItem(${item.productId})" title="Remove">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
          </button>
        </div>
      </div>
      <div class="cart-item-total">$${(item.price * item.quantity).toFixed(2)}</div>
    </div>
  `).join('');
}

async function addToCart(id, name, price, emoji, unit) {
  const btn = document.getElementById(`add-btn-${id}`);
  btn.classList.add('added');
  btn.innerHTML = '✓ Added';
  setTimeout(() => {
    btn.classList.remove('added');
    btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14"/><path d="M5 12h14"/></svg> Add`;
  }, 1200);

  const { data } = await api('/api/cart', { method: 'POST', body: { productId: id, name, price, emoji, unit } });
  renderCart(data);
  showToast(`${emoji} ${name} added to cart`);
}

async function updateCartItem(productId, quantity) {
  const { data } = await api(`/api/cart/${productId}`, { method: 'PUT', body: { quantity } });
  renderCart(data);
}

async function removeCartItem(productId) {
  const { data } = await api(`/api/cart/${productId}`, { method: 'DELETE' });
  renderCart(data);
  showToast('Item removed from cart');
}

function toggleCart() {
  cartOpen = !cartOpen;
  document.getElementById('cart-overlay').classList.toggle('open', cartOpen);
  document.getElementById('cart-sidebar').classList.toggle('open', cartOpen);
  document.body.style.overflow = cartOpen ? 'hidden' : '';
}

// ── CHECKOUT ──
function showCheckout() {
  toggleCart(); // close cart sidebar
  const overlay = document.getElementById('checkout-overlay');
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';

  // populate summary
  const cartData = getCurrentCartFromDOM();
  const summary = document.getElementById('checkout-summary');
  summary.innerHTML = `<h4>Order Summary</h4>` +
    document.querySelectorAll('.cart-item').length + ' item(s) in cart' +
    `<div class="checkout-total"><span>Total</span><span>${document.getElementById('cart-total').textContent}</span></div>`;

  document.getElementById('checkout-form-step').classList.remove('hidden');
  document.getElementById('checkout-confirm-step').classList.add('hidden');
}

function getCurrentCartFromDOM() {
  return { total: document.getElementById('cart-total').textContent };
}

function closeCheckout() {
  document.getElementById('checkout-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

async function placeOrder(e) {
  e.preventDefault();
  const btn = document.getElementById('btn-place-order');
  const btnText = btn.querySelector('.btn-text');
  const loader = document.getElementById('order-loader');
  btnText.classList.add('hidden');
  loader.classList.remove('hidden');
  btn.disabled = true;

  const customer = {
    name: document.getElementById('customer-name').value,
    email: document.getElementById('customer-email').value,
    phone: document.getElementById('customer-phone').value,
    address: document.getElementById('customer-address').value,
    notes: document.getElementById('delivery-notes').value
  };

  try {
    const { data: order } = await api('/api/orders', { method: 'POST', body: { customer } });

    // Show confirmation
    document.getElementById('checkout-form-step').classList.add('hidden');
    document.getElementById('checkout-confirm-step').classList.remove('hidden');

    document.getElementById('confirm-details').innerHTML = `
      <div class="detail-row"><span>Order ID</span><span>${order.id}</span></div>
      <div class="detail-row"><span>Status</span><span>✅ ${order.status}</span></div>
      <div class="detail-row"><span>Items</span><span>${order.items.length} product(s)</span></div>
      <div class="detail-row"><span>Delivery</span><span>${order.estimatedDelivery}</span></div>
      <div class="detail-row highlight"><span>Total Paid</span><span>$${order.total.toFixed(2)}</span></div>
    `;

    // Reset form & cart
    document.getElementById('checkout-form').reset();
    loadCart();
    showToast('🎉 Order placed successfully!');
  } catch (err) {
    showToast('Failed to place order. Please try again.');
  } finally {
    btnText.classList.remove('hidden');
    loader.classList.add('hidden');
    btn.disabled = false;
  }
}

// ── ORDERS PAGE ──
async function loadOrders() {
  const { data } = await api('/api/orders');
  const list = document.getElementById('orders-list');
  const empty = document.getElementById('empty-orders');

  if (!data || data.length === 0) {
    list.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }
  empty.classList.add('hidden');

  list.innerHTML = data.map(o => `
    <div class="order-card">
      <div class="order-header">
        <span class="order-id">${o.id}</span>
        <span class="order-status">${o.status.toUpperCase()}</span>
      </div>
      <div class="order-items-preview">
        ${o.items.map(i => `<span class="order-item-chip">${i.emoji} ${i.name} ×${i.quantity}</span>`).join('')}
      </div>
      <div class="order-footer">
        <span class="order-total">$${o.total.toFixed(2)}</span>
        <span class="order-date">${new Date(o.createdAt).toLocaleString()}</span>
      </div>
    </div>
  `).join('');
}

// ── PAGE NAVIGATION ──
function showPage(page) {
  const hero = document.getElementById('hero-section');
  const productsSection = document.getElementById('products-section');
  const ordersSection = document.getElementById('orders-section');

  productsSection.classList.remove('active');
  ordersSection.classList.remove('active');

  if (page === 'home') {
    hero.style.display = '';
    productsSection.classList.add('active');
    loadProducts();
  } else if (page === 'orders') {
    hero.style.display = 'none';
    ordersSection.classList.add('active');
    loadOrders();
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ── NAVBAR SCROLL ──
function setupNavScroll() {
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 20);
  });
}

// ── TOAST ──
function showToast(message) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span class="toast-icon">✓</span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}
