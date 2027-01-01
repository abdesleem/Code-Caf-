// Code Café — Menu, Filtering, and Persistent Favorites
const FAVORITES_STORAGE_KEY = 'codeCafeFavorites';

const products = [
  {
    name: 'Espresso',
    category: 'Drinks',
    image: 'images/menu-espresso.svg',
    description: 'Small cup, bold focus. A classic shot for a quick reset.',
    price: '$2.00'
  },
  {
    name: 'Vanilla Latte',
    category: 'Drinks',
    image: 'images/menu-latte.svg',
    description: 'Smooth espresso, steamed milk, and a warm touch of vanilla.',
    price: '$3.50'
  },
  {
    name: 'Chocolate Chip Cookie',
    category: 'Baked Goods',
    image: 'images/menu-cookie.svg',
    description: 'Warm, chewy debugging fuel loaded with dark chocolate chips.',
    price: '$1.25'
  },
  {
    name: 'Americano',
    category: 'Drinks',
    image: 'images/menu-americano.svg',
    description: 'Rich espresso diluted with hot water for long study sessions.',
    price: '$2.50'
  },
  {
    name: 'Lemon Cookie',
    category: 'Baked Goods',
    image: 'images/menu-lemon-cookie.svg',
    description: 'Bright, zesty, and lightly glazed for a refreshing afternoon break.',
    price: '$3.00'
  },
  {
    name: 'Mocha',
    category: 'Drinks',
    image: 'images/menu-mocha.svg',
    description: 'Velvety espresso blended with steamed milk and rich cocoa.',
    price: '$5.25'
  }
];

function loadFavorites() {
  try {
    const saved = localStorage.getItem(FAVORITES_STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function saveFavorites(list) {
  try {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

const favorites = loadFavorites();
const searchInput = document.querySelector('#name-search');
const categoryFilter = document.querySelector('#category_Filter');
const productsContainer = document.querySelector('#products-container');
const favoritesList = document.querySelector('#favorites-list');
const messageBox = document.querySelector('#message');

function displayProducts() {
  productsContainer.innerHTML = '';

  products.forEach((product) => {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.dataset.category = product.category;
    card.dataset.name = product.name;

    const imgWrap = document.createElement('div');
    imgWrap.className = 'product-img-wrap';
    const image = document.createElement('img');
    image.src = product.image;
    image.alt = `${product.name} illustration`;
    imgWrap.appendChild(image);

    const meta = document.createElement('div');
    meta.className = 'product-meta';
    const category = document.createElement('span');
    category.className = 'product-category';
    category.textContent = product.category;

    const price = document.createElement('span');
    price.className = 'product-price';
    price.textContent = product.price;
    meta.append(category, price);

    const title = document.createElement('h3');
    title.textContent = product.name;

    const description = document.createElement('p');
    description.className = 'product-desc';
    description.textContent = product.description;

    const favoriteButton = document.createElement('button');
    favoriteButton.type = 'button';
    const isSaved = favorites.includes(product.name);
    favoriteButton.textContent = isSaved ? 'In Favorites ✓' : 'Add to Favorites';
    if (isSaved) favoriteButton.classList.add('is-favorited');
    favoriteButton.addEventListener('click', () => addToFavorites(product.name));

    card.append(imgWrap, meta, title, description, favoriteButton);
    productsContainer.appendChild(card);
  });
}

function updateFavoriteButtons() {
  productsContainer.querySelectorAll('article.product-card').forEach((card) => {
    const btn = card.querySelector('button');
    const isSaved = favorites.includes(card.dataset.name);
    btn.textContent = isSaved ? 'In Favorites ✓' : 'Add to Favorites';
    btn.classList.toggle('is-favorited', isSaved);
  });
}

function filterProducts() {
  const query = searchInput.value.toLowerCase().trim();
  const selectedCategory = categoryFilter.value;
  let visibleCount = 0;

  productsContainer.querySelectorAll('article.product-card').forEach((card) => {
    const cardName = card.dataset.name.toLowerCase();
    const cardCategory = card.dataset.category;
    const matchesName = cardName.includes(query);
    const matchesCategory = selectedCategory === 'All' || selectedCategory === cardCategory;

    if (matchesName && matchesCategory) {
      card.style.display = '';
      visibleCount++;
    } else {
      card.style.display = 'none';
    }
  });

  let emptyEl = productsContainer.querySelector('.empty-filter-state');
  if (visibleCount === 0) {
    if (!emptyEl) {
      emptyEl = document.createElement('div');
      emptyEl.className = 'empty-filter-state';
      emptyEl.textContent = 'No menu items match your search. Try another keyword or category.';
      productsContainer.appendChild(emptyEl);
    }
  } else if (emptyEl) {
    emptyEl.remove();
  }
}

function addToFavorites(name) {
  if (favorites.includes(name)) {
    showMessage(`${name} is already in your favorites!`);
    return;
  }

  favorites.push(name);
  saveFavorites(favorites);
  displayFavorites();
  updateFavoriteButtons();
  showMessage(`${name} has been added to your favorites!`);
}

function displayFavorites() {
  favoritesList.innerHTML = '';

  const title = document.createElement('h3');
  title.textContent = `Favorites (${favorites.length})`;
  favoritesList.appendChild(title);

  if (favorites.length === 0) {
    const emptyText = document.createElement('p');
    emptyText.textContent = 'Your favorite picks for this visit will appear here.';
    favoritesList.appendChild(emptyText);
    return;
  }

  favorites.forEach((productName) => {
    const row = document.createElement('div');
    row.className = 'favorite-row';

    const nameEl = document.createElement('p');
    nameEl.textContent = productName;

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.textContent = 'Remove';
    deleteButton.addEventListener('click', () => removeFromFavorites(productName));

    row.append(nameEl, deleteButton);
    favoritesList.appendChild(row);
  });
}

function removeFromFavorites(productName) {
  const index = favorites.indexOf(productName);
  if (index === -1) return;

  favorites.splice(index, 1);
  saveFavorites(favorites);
  displayFavorites();
  updateFavoriteButtons();
  showMessage(`${productName} was removed from your favorites.`);
}

function showMessage(text) {
  const toast = document.createElement('p');
  toast.className = 'toast-msg';
  toast.textContent = text;
  messageBox.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 2600);
}

searchInput.addEventListener('input', filterProducts);
categoryFilter.addEventListener('change', filterProducts);

displayProducts();
displayFavorites();
