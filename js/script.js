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
