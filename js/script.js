const products = [
  { id: 1, name: "Trail Runner Sneaker", category: "shoes", price: 89, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80", desc: "Lightweight trail sneaker with breathable mesh upper and grip sole." },
  { id: 2, name: "Classic Court Sneaker", category: "shoes", price: 74, img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500&q=80", desc: "A timeless low-top sneaker in premium leather." },
  { id: 3, name: "Canvas Weekender Bag", category: "bags", price: 65, img: "https://images.unsplash.com/photo-1547949003-9792a18a2601?w=500&q=80", desc: "Durable canvas weekender with leather trim, fits a 2-night trip." },
  { id: 4, name: "Leather Crossbody Bag", category: "bags", price: 58, img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&q=80", desc: "Compact crossbody bag in full-grain leather." },
  { id: 5, name: "Minimal Wool Cap", category: "accessories", price: 24, img: "https://images.unsplash.com/photo-1521369909029-2afed882baee?w=500&q=80", desc: "Merino wool cap for cold mornings, one size fits most." },
  { id: 6, name: "Aviator Sunglasses", category: "accessories", price: 39, img: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=80", desc: "UV400 aviator sunglasses with polarized lenses." },
  { id: 7, name: "High-Top Sneaker", category: "shoes", price: 95, img: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=500&q=80", desc: "High-top sneaker with cushioned collar and rubber sole." },
  { id: 8, name: "Everyday Tote Bag", category: "bags", price: 48, img: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=500&q=80", desc: "Roomy cotton canvas tote for daily errands." }
];

const productGrid = document.getElementById("productGrid");

function renderProducts(list) {
  productGrid.innerHTML = list.map(p => `
    <div class="product-card" data-id="${p.id}">
      <img src="${p.img}" alt="${p.name}" loading="lazy" />
      <div class="product-card__body">
        <h3>${p.name}</h3>
        <p>${p.category}</p>
        <div class="product-card__footer">
          <span>$${p.price}</span>
          <button class="add-to-cart" data-id="${p.id}">Add to Cart</button>
        </div>
      </div>
    </div>
  `).join("");
}

renderProducts(products);

const filters = document.getElementById("filters");
filters.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  filters.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("is-active"));
  btn.classList.add("is-active");
  const type = btn.dataset.filter;
  renderProducts(type === "all" ? products : products.filter(p => p.category === type));
});

document.getElementById("year").textContent = new Date().getFullYear();

let cart = JSON.parse(localStorage.getItem("cart") || "[]");

const cartPanel = document.getElementById("cartPanel");
const cartOverlay = document.getElementById("cartOverlay");
const cartToggle = document.getElementById("cartToggle");
const cartClose = document.getElementById("cartClose");
const cartItemsEl = document.getElementById("cartItems");
const cartCountEl = document.getElementById("cartCount");
const cartTotalEl = document.getElementById("cartTotal");

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(id) {
  const existing = cart.find(item => item.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ id, qty: 1 });
  saveCart();
  renderCart();
}

function updateQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  saveCart();
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  renderCart();
}

function renderCart() {
  const count = cart.reduce((sum, i) => sum + i.qty, 0);
  cartCountEl.textContent = count;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p class="cart-empty">Your cart is empty.</p>`;
    cartTotalEl.textContent = "$0.00";
    return;
  }

  let total = 0;
  cartItemsEl.innerHTML = cart.map(item => {
    const product = products.find(p => p.id === item.id);
    total += product.price * item.qty;
    return `
      <div class="cart-item">
        <img src="${product.img}" alt="${product.name}" />
        <div class="cart-item__info">
          <h4>${product.name}</h4>
          <span>$${product.price}</span>
          <div class="cart-item__qty">
            <button data-action="dec" data-id="${item.id}">-</button>
            <span>${item.qty}</span>
            <button data-action="inc" data-id="${item.id}">+</button>
          </div>
        </div>
        <button class="cart-item__remove" data-action="remove" data-id="${item.id}"><i class="fa-solid fa-trash"></i></button>
      </div>
    `;
  }).join("");

  cartTotalEl.textContent = `$${total.toFixed(2)}`;
}

productGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".add-to-cart");
  if (!btn) return;
  addToCart(Number(btn.dataset.id));
});

cartItemsEl.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  const id = Number(btn.dataset.id);
  const action = btn.dataset.action;
  if (action === "inc") updateQty(id, 1);
  if (action === "dec") updateQty(id, -1);
  if (action === "remove") removeFromCart(id);
});

function openCart() { cartPanel.classList.add("is-open"); cartOverlay.classList.add("is-open"); }
function closeCart() { cartPanel.classList.remove("is-open"); cartOverlay.classList.remove("is-open"); }

cartToggle.addEventListener("click", openCart);
cartClose.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

renderCart();

const modalOverlay = document.getElementById("modalOverlay");
const productModal = document.getElementById("productModal");
const modalClose = document.getElementById("modalClose");
const modalContent = document.getElementById("modalContent");

function openModal(id) {
  const p = products.find(x => x.id === id);
  modalContent.innerHTML = `
    <img src="${p.img}" alt="${p.name}" />
    <div class="product-modal__info">
      <h3>${p.name}</h3>
      <p class="desc">${p.desc}</p>
      <div class="price">$${p.price}</div>
      <button class="btn btn--primary" data-id="${p.id}" id="modalAddBtn">Add to Cart</button>
    </div>
  `;
  modalOverlay.classList.add("is-open");
  productModal.classList.add("is-open");
}

function closeModal() {
  modalOverlay.classList.remove("is-open");
  productModal.classList.remove("is-open");
}

productGrid.addEventListener("click", (e) => {
  const card = e.target.closest(".product-card");
  if (!card || e.target.closest(".add-to-cart")) return;
  openModal(Number(card.dataset.id));
});

modalContent.addEventListener("click", (e) => {
  const btn = e.target.closest("#modalAddBtn");
  if (!btn) return;
  addToCart(Number(btn.dataset.id));
  closeModal();
  openCart();
});

modalClose.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", closeModal);
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("is-open");
});
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("is-open"));
});

const checkoutForm = document.getElementById("checkoutForm");
const formSuccess = document.getElementById("formSuccess");

function setFieldError(field, message) {
  const errorEl = checkoutForm.querySelector(`[data-error-for="${field.name}"]`);
  const wrapper = field.closest(".form-field");
  if (message) {
    wrapper.classList.add("has-error");
    errorEl.textContent = message;
  } else {
    wrapper.classList.remove("has-error");
    errorEl.textContent = "";
  }
}

function validateCheckout() {
  let valid = true;
  const fields = ["fullName", "email", "address", "city", "cardNumber", "expiry"];
  fields.forEach(name => {
    const field = checkoutForm[name];
    if (!field.value.trim()) {
      setFieldError(field, "This field is required.");
      valid = false;
    } else {
      setFieldError(field, "");
    }
  });

  const emailField = checkoutForm.email;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (emailField.value.trim() && !emailPattern.test(emailField.value.trim())) {
    setFieldError(emailField, "Enter a valid email.");
    valid = false;
  }

  const cardField = checkoutForm.cardNumber;
  const digitsOnly = cardField.value.replace(/\s/g, "");
  if (cardField.value.trim() && (digitsOnly.length !== 16 || !/^\d+$/.test(digitsOnly))) {
    setFieldError(cardField, "Enter a 16-digit card number.");
    valid = false;
  }

  return valid;
}

checkoutForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!validateCheckout()) return;
  formSuccess.hidden = false;
  checkoutForm.reset();
  cart = [];
  saveCart();
  renderCart();
  setTimeout(() => { formSuccess.hidden = true; }, 6000);
});
