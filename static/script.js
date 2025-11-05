// script.js - persistent cart shared across pages using localStorage

const STORAGE_KEY = 'greenfresh_cart_v1';
let cart = [];

/* ---------- Utilities ---------- */
function saveCart() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  updateCartUI();
}
function loadCart() {
  const raw = localStorage.getItem(STORAGE_KEY);
  cart = raw ? JSON.parse(raw) : [];
}
function findItem(name) {
  return cart.find(i => i.name === name);
}

/* ---------- Cart logic ---------- */
function changeQuantity(name, price, delta) {
  price = Number(price) || 0;
  const item = findItem(name);
  if (item) {
    item.quantity += delta;
    if (item.quantity <= 0) {
      cart = cart.filter(i => i.name !== name);
    }
  } else if (delta > 0) {
    cart.push({ name, price, quantity: 1 });
  }
  saveCart();
  updateAllProductQtyDisplays();
}

function clearCart() {
  cart = [];
  saveCart();
  updateAllProductQtyDisplays();
}

/* ---------- UI updates ---------- */
function updateCartUI() {
  const ul = document.getElementById('cart-items');
  const totalP = document.getElementById('cart-total');
  const cartCount = document.getElementById('cart-count');

  if (!ul || !totalP || !cartCount) return;

  ul.innerHTML = '';
  let total = 0;
  let count = 0;

  cart.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.name} - ₹${item.price} × ${item.quantity}`;
    ul.appendChild(li);
    total += item.price * item.quantity;
    count += item.quantity;
  });

  totalP.textContent = `Total: ₹${total}`;
  cartCount.textContent = count;
}

/* update qty shown on each product card */
function updateProductQtyDisplayForCard(card) {
  const name = card.dataset.name || (card.querySelector('.add-to-cart')?.dataset.name);
  const span = card.querySelector('.qty-display');
  if (!span) return;
  const item = findItem(name);
  span.textContent = item ? item.quantity : 0;
}
function updateAllProductQtyDisplays() {
  document.querySelectorAll('.product-card').forEach(updateProductQtyDisplayForCard);
}

/* ---------- DOM setup ---------- */
document.addEventListener('DOMContentLoaded', () => {
  loadCart();
  updateCartUI();

  // Build controls for each product card
  document.querySelectorAll('.product-card').forEach(card => {
    // get name/price from dataset or from original button
    const btn = card.querySelector('.add-to-cart');
    const name = card.dataset.name || (btn && btn.dataset.name) || 'Unnamed';
    const price = card.dataset.price || (btn && btn.dataset.price) || 0;

    // build the controls (minus, qty, add, plus)
    const controls = document.createElement('div');
    controls.className = 'button-group';

    const minus = document.createElement('button');
    minus.className = 'qty-btn';
    minus.textContent = '-';
    minus.addEventListener('click', () => changeQuantity(name, price, -1));

    const qty = document.createElement('span');
    qty.className = 'qty-display';
    qty.textContent = findItem(name)?.quantity || 0;

    const add = document.createElement('button');
    add.className = 'qty-btn';
    add.textContent = 'Add';
    add.addEventListener('click', () => changeQuantity(name, price, 1));

    const plus = document.createElement('button');
    plus.className = 'qty-btn';
    plus.textContent = '+';
    plus.addEventListener('click', () => changeQuantity(name, price, 1));

    controls.append(minus, qty, add, plus);

    // remove original button (if present) and append controls
    if (btn) btn.remove();
    card.appendChild(controls);
  });

  // Cart toggle
  const cartIcon = document.getElementById('cart-icon');
  const cartContainer = document.getElementById('cart-container');
  if (cartIcon && cartContainer) {
    cartIcon.addEventListener('click', () => cartContainer.classList.toggle('show'));
  }

  // Clear cart button
  const clearBtn = document.getElementById('clear-cart');
  if (clearBtn) clearBtn.addEventListener('click', clearCart);

  // click outside to close (nice-to-have)
  document.addEventListener('click', (e) => {
    if (!cartContainer) return;
    if (!cartContainer.classList.contains('show')) return;
    const target = e.target;
    if (!cartContainer.contains(target) && !document.getElementById('cart-icon').contains(target)) {
      cartContainer.classList.remove('show');
    }
  });

  // Make sure UI reflects loaded cart
  updateAllProductQtyDisplays();
});
