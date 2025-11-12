import { addBtnListeners } from './cartService.js'

// ===== Product Fetching =====

async function getProducts(filters = {}) {
  const queryParams = new URLSearchParams(filters)
  const res = await fetch(`/api/products?${queryParams}`)
  return await res.json()
}

// ===== Rendering products =====

export function renderProducts(products) {
  const albumsContainer = document.getElementById('products-container')
  const cards = products.map((snack) => {
    return `
      <div class="product-card">
        <img src="./images/${snack.image}" alt="${snack.title}">
        <h2>${snack.name}</h2>
        <p>₱${snack.price}</p>
        <button class="main-btn add-btn" data-id="${snack.id}">Add to Cart</button>
        <p class="genre-label">${snack.category}</p>
      </div>
    `
  }).join('')

  albumsContainer.innerHTML = cards
  addBtnListeners()
}

// ===== Handling filtering =====

export async function applySearchFilter() {
  const search = document.getElementById('search-input').value.trim()
  const filters = {}
  if (search) filters.search = search
  const products = await getProducts(filters)
  renderProducts(products)
}
