let allProducts = [];
let filteredProducts = [];
let currentPage = 1;
const itemsPerPage = 6;

//  Function to fetch products
async function fetchProducts() {
  try {
    const res = await fetch("https://dummyjson.com/products");
    const data = await res.json();
    allProducts = data.products;
    filteredProducts = allProducts;
    renderProducts();
    renderPagination();
  } catch (error) {
    console.error("Error fetching products:", error);
  }
}

// Render products for the current page
function renderProducts() {
  const productList = document.getElementById("productList");

  const start = (currentPage - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  const paginatedProducts = filteredProducts.slice(start, end);

  productList.innerHTML = paginatedProducts
    .map(
      (product) => `
      <div class="product-card" data-id="${product.id}">
        <img src="${product.thumbnail}" alt="${product.title}" />
        <h3>${product.title}</h3>
        <p>$${product.price}</p>
      </div>
    `
    )
    .join("");

  // Add click listeners for modal opening
  document.querySelectorAll(".product-card").forEach((card) => {
    card.addEventListener("click", () => {
      const productId = card.getAttribute("data-id");
      const product = filteredProducts.find((p) => p.id == productId);
      openModal(product);
    });
  });
}
// Render pagination buttons
function renderPagination() {
  const pagination = document.getElementById("pagination");
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  pagination.innerHTML = "";
  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement("button");
    btn.innerText = i;
    btn.classList.toggle("active", i === currentPage);

    btn.addEventListener("click", () => {
      currentPage = i;
      renderProducts();
      renderPagination();
    });
    pagination.appendChild(btn);
  }
}

// Modal
function openModal(product) {
  const modal = document.getElementById("productModal");
  const modalBody = document.getElementById("modalBody");

  modalBody.innerHTML = `
    <img src="${product.thumbnail}" alt="${product.title}">
    <h2>${product.title}</h2>
    <p><strong>Price:</strong> $${product.price}</p>
    <p><strong>Rating:</strong> ⭐ ${product.rating}</p>
    <p>${product.description}</p>
  `;

  modal.classList.remove("hidden");
}

// Close modal events
document.getElementById("closeModal").addEventListener("click", () => {
  document.getElementById("productModal").classList.add("hidden");
});

// Close modal on overlay click
document.getElementById("productModal").addEventListener("click", (e) => {
  if (e.target.id === "productModal") {
    document.getElementById("productModal").classList.add("hidden");
  }
});

// Filter and Search

function applyFilters() {
  const query = document
    .getElementById("searchInput")
    .value.toLowerCase()
    .trim();
  const category = document.getElementById("categoryFilter").value;
  const maxPrice = document.getElementById("priceFilter").value;

  filteredProducts = allProducts.filter((product) => {
    const matchesSearch =
      product.title.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query);

    const matchesCategory = category === "all" || product.category === category;

    const matchesPrice = !maxPrice || product.price <= Number(maxPrice);

    return matchesCategory && matchesPrice && matchesSearch;
  });

  currentPage = 1;
  renderProducts();
  renderPagination();
}

document.getElementById("searchInput").addEventListener("input", applyFilters);
document
  .getElementById("categoryFilter")
  .addEventListener("change", applyFilters);
document.getElementById("priceFilter").addEventListener("input", applyFilters);

fetchProducts();
