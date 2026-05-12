const productContainer = document.getElementById("productContainer");
const loading = document.getElementById("loading");
const error = document.getElementById("error");
const searchInput = document.getElementById("searchInput");

let allProducts = [];

// Fetch Products from Public API
async function fetchProducts() {
  loading.style.display = "block";
  error.textContent = "";

  try {
    const response = await fetch("https://fakestoreapi.com/products");

    if (!response.ok) {
      throw new Error("Failed to fetch product data");
    }

    const data = await response.json();
    allProducts = data;

    displayProducts(allProducts);

  } catch (err) {
    error.textContent = err.message;
  } finally {
    loading.style.display = "none";
  }
}

// Display Products
function displayProducts(products) {
  productContainer.innerHTML = "";

  if (products.length === 0) {
    productContainer.innerHTML = "<p>No products found.</p>";
    return;
  }

  products.forEach(product => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${product.image}" alt="${product.title}">
      <h3>${product.title.substring(0, 40)}...</h3>
      <p>$${product.price}</p>
    `;

    productContainer.appendChild(card);
  });
}

// Search Feature
searchInput.addEventListener("input", (e) => {
  const searchTerm = e.target.value.toLowerCase();

  const filteredProducts = allProducts.filter(product =>
    product.title.toLowerCase().includes(searchTerm)
  );

  displayProducts(filteredProducts);
});

// Run App
fetchProducts();