// Recipe Database
const recipes = [
  { id: 1, name: "Classic Pancakes", category: "breakfast", time: 20, difficulty: "Easy", image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=400&h=300&fit=crop", ingredients: ["2 cups flour", "2 tbsp sugar", "1 tbsp baking powder", "1/2 tsp salt", "1 egg", "1.5 cups milk", "2 tbsp melted butter"], instructions: "Mix dry ingredients. Whisk egg, milk, and butter. Combine until just mixed. Cook on griddle until bubbles form. Flip and cook golden." },
  { id: 2, name: "Avocado Toast", category: "breakfast", time: 10, difficulty: "Easy", image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&h=300&fit=crop", ingredients: ["2 slices sourdough", "1 ripe avocado", "Lemon juice", "Red pepper flakes", "Salt & pepper"], instructions: "Toast bread. Mash avocado with lemon juice. Spread on toast. Season with salt, pepper, and chili flakes." },
  { id: 3, name: "Grilled Salmon", category: "lunch", time: 25, difficulty: "Medium", image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400&h=300&fit=crop", ingredients: ["Salmon fillet", "Olive oil", "Lemon", "Garlic", "Rosemary", "Salt & pepper"], instructions: "Season salmon with oil, garlic, rosemary. Grill 4-5 mins per side. Squeeze lemon before serving." },
  { id: 4, name: "Spaghetti Carbonara", category: "dinner", time: 30, difficulty: "Medium", image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400&h=300&fit=crop", ingredients: ["Spaghetti", "Pancetta", "Eggs", "Pecorino cheese", "Black pepper"], instructions: "Cook pasta. Fry pancetta. Mix eggs and cheese. Combine everything off heat. Season with pepper." },
  { id: 5, name: "Chocolate Cake", category: "dessert", time: 60, difficulty: "Hard", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop", ingredients: ["Flour", "Cocoa powder", "Sugar", "Eggs", "Butter", "Baking soda", "Milk"], instructions: "Mix dry ingredients. Cream butter and sugar. Add eggs. Combine with dry. Bake at 350°F for 35 mins." },
  { id: 6, name: "Caesar Salad", category: "lunch", time: 15, difficulty: "Easy", image: "https://images.unsplash.com/photo-1550304943-4f24f54dd8cf?w=400&h=300&fit=crop", ingredients: ["Romaine lettuce", "Croutons", "Parmesan", "Caesar dressing", "Lemon"], instructions: "Chop lettuce. Toss with dressing. Top with croutons and parmesan." },
  { id: 7, name: "Beef Stew", category: "dinner", time: 120, difficulty: "Hard", image: "https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?w=400&h=300&fit=crop", ingredients: ["Beef chuck", "Carrots", "Potatoes", "Onion", "Beef broth", "Red wine"], instructions: "Brown beef. Sauté vegetables. Add broth and wine. Simmer 2 hours until tender." },
  { id: 8, name: "Fruit Smoothie Bowl", category: "breakfast", time: 10, difficulty: "Easy", image: "https://images.unsplash.com/photo-1546039907-7fa05f864c02?w=400&h=300&fit=crop", ingredients: ["Banana", "Frozen berries", "Greek yogurt", "Granola", "Honey"], instructions: "Blend banana, berries, yogurt. Pour into bowl. Top with granola and honey." },
  { id: 9, name: "Chicken Tikka Masala", category: "dinner", time: 45, difficulty: "Medium", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop", ingredients: ["Chicken", "Yogurt", "Tomato sauce", "Cream", "Garlic", "Spices"], instructions: "Marinate chicken. Grill until charred. Simmer in creamy tomato sauce. Serve with rice." },
  { id: 10, name: "Cheesecake", category: "dessert", time: 90, difficulty: "Hard", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&h=300&fit=crop", ingredients: ["Cream cheese", "Sugar", "Eggs", "Graham crackers", "Butter", "Vanilla"], instructions: "Make crust. Blend filling. Bake in water bath. Cool overnight." },
  { id: 11, name: "Vegetable Stir Fry", category: "lunch", time: 20, difficulty: "Easy", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop", ingredients: ["Broccoli", "Bell peppers", "Carrots", "Soy sauce", "Ginger", "Garlic"], instructions: "Stir-fry vegetables in hot wok. Add soy sauce and ginger. Serve with rice." },
  { id: 12, name: "Margherita Pizza", category: "dinner", time: 40, difficulty: "Medium", image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=400&h=300&fit=crop", ingredients: ["Pizza dough", "Tomato sauce", "Fresh mozzarella", "Basil", "Olive oil"], instructions: "Roll dough. Top with sauce, cheese, basil. Bake at 475°F for 12 mins." }
];

// Global State
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
let currentFilter = 'all';
let currentSearch = '';

// DOM Elements
let recipeGrid, emptyState, loadingSpinner, modal, modalFavoriteBtn, currentModalRecipeId;
let favCountDesktop, favCountMobile, backToTop, searchInput;

// Initialize AOS
AOS.init({ duration: 800, once: true });

// Utility Functions
function saveFavorites() {
  localStorage.setItem('favorites', JSON.stringify(favorites));
  updateFavoriteCounters();
}

function updateFavoriteCounters() {
  const count = favorites.length;
  if (favCountDesktop) favCountDesktop.textContent = count;
  if (favCountMobile) favCountMobile.textContent = count;
}

function showToast(message, isError = false) {
  const existingToast = document.querySelector('.toast-notification');
  if (existingToast) existingToast.remove();
  
  const toast = document.createElement('div');
  toast.className = 'toast-notification';
  toast.style.background = isError ? '#dc2626' : '#10b981';
  toast.innerHTML = `<i class="fas ${isError ? 'fa-exclamation-circle' : 'fa-check-circle'} mr-2"></i>${message}`;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

function isFavorite(recipeId) {
  return favorites.includes(recipeId);
}

function toggleFavorite(recipeId) {
  if (isFavorite(recipeId)) {
    favorites = favorites.filter(id => id !== recipeId);
    saveFavorites();
    showToast('Removed from favorites ❌');
  } else {
    favorites.push(recipeId);
    saveFavorites();
    showToast('Added to favorites ❤️');
  }
  renderRecipes();
  updateModalFavoriteButton();
}

function updateModalFavoriteButton() {
  if (modalFavoriteBtn && currentModalRecipeId) {
    const isFav = isFavorite(currentModalRecipeId);
    modalFavoriteBtn.innerHTML = isFav ? '<i class="fas fa-heart mr-2"></i> Remove from Favorites' : '<i class="far fa-heart mr-2"></i> Add to Favorites';
    modalFavoriteBtn.className = `px-6 py-2 rounded-full font-semibold transition-all duration-300 shadow-md ${isFav ? 'bg-red-500 text-white' : 'bg-amber-500 text-white hover:bg-amber-600'}`;
  }
}

// Render Recipes
function renderRecipes() {
  if (!recipeGrid) return;
  
  let filtered = recipes.filter(recipe => {
    const matchesCategory = currentFilter === 'all' || recipe.category === currentFilter;
    const matchesSearch = recipe.name.toLowerCase().includes(currentSearch.toLowerCase());
    return matchesCategory && matchesSearch;
  });
  
  if (emptyState) {
    if (filtered.length === 0) {
      recipeGrid.classList.add('hidden');
      emptyState.classList.remove('hidden');
    } else {
      recipeGrid.classList.remove('hidden');
      emptyState.classList.add('hidden');
    }
  }
  
  recipeGrid.innerHTML = filtered.map(recipe => `
    <div class="recipe-card bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300" data-id="${recipe.id}" data-aos="fade-up">
      <img src="${recipe.image}" alt="${recipe.name}" class="w-full h-48 object-cover">
      <div class="p-5">
        <div class="flex justify-between items-start mb-2">
          <h3 class="text-xl font-bold text-gray-800">${recipe.name}</h3>
          <button class="favorite-btn text-2xl transition-colors ${isFavorite(recipe.id) ? 'text-red-500' : 'text-gray-400 hover:text-red-400'}" data-id="${recipe.id}">
            <i class="${isFavorite(recipe.id) ? 'fas' : 'far'} fa-heart"></i>
          </button>
        </div>
        <div class="flex items-center gap-3 text-sm text-gray-600 mb-3">
          <span><i class="far fa-clock text-amber-500"></i> ${recipe.time} min</span>
          <span><i class="fas fa-chart-line text-amber-500"></i> ${recipe.difficulty}</span>
        </div>
        <div class="flex flex-wrap gap-2">
          <span class="text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded-full">${recipe.category}</span>
        </div>
      </div>
    </div>
  `).join('');
  
  attachCardEvents();
  attachFavoriteButtonEvents();
}

function attachCardEvents() {
  document.querySelectorAll('.recipe-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.favorite-btn')) return;
      const id = parseInt(card.dataset.id);
      openModal(id);
    });
  });
}

function attachFavoriteButtonEvents() {
  document.querySelectorAll('.favorite-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      toggleFavorite(id);
    });
  });
}

// Modal Functions
function openModal(recipeId) {
  const recipe = recipes.find(r => r.id === recipeId);
  if (!recipe) return;
  currentModalRecipeId = recipeId;
  
  document.getElementById('modalTitle').textContent = recipe.name;
  document.getElementById('modalImage').src = recipe.image;
  document.getElementById('modalTime').textContent = recipe.time;
  document.getElementById('modalCategory').textContent = recipe.category.charAt(0).toUpperCase() + recipe.category.slice(1);
  document.getElementById('modalDifficulty').textContent = recipe.difficulty;
  
  const ingredientsList = document.getElementById('modalIngredients');
  ingredientsList.innerHTML = recipe.ingredients.map(ing => `<li><i class="fas fa-check-circle text-amber-500 text-sm mr-2"></i>${ing}</li>`).join('');
  
  document.getElementById('modalInstructions').textContent = recipe.instructions;
  
  updateModalFavoriteButton();
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}

// Filter & Search
function applyFilters() {
  renderRecipes();
}

// Event Listeners Setup
function setupEventListeners() {
  // Filter chips
  document.querySelectorAll('.filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active-filter'));
      chip.classList.add('active-filter');
      currentFilter = chip.dataset.category;
      applyFilters();
    });
  });
  
  // Search
  searchInput.addEventListener('input', (e) => {
    currentSearch = e.target.value;
    applyFilters();
  });
  
  // Modal close
  document.getElementById('closeModalBtn').addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  
  // Modal favorite button
  modalFavoriteBtn.addEventListener('click', () => {
    if (currentModalRecipeId) toggleFavorite(currentModalRecipeId);
  });
  
  // Navigation
  document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const nav = link.dataset.nav;
      if (nav === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        currentFilter = 'all';
        currentSearch = '';
        searchInput.value = '';
        document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active-filter'));
        document.querySelector('.filter-chip[data-category="all"]').classList.add('active-filter');
        applyFilters();
      } else if (nav === 'favorites') {
        currentFilter = 'all';
        currentSearch = '';
        searchInput.value = '';
        const favIds = favorites;
        if (favIds.length === 0) {
          showToast("You haven't added any favorites yet! ❤️", true);
        } else {
          const favRecipes = recipes.filter(r => favorites.includes(r.id));
          if (recipeGrid) {
            recipeGrid.innerHTML = favRecipes.map(recipe => `
              <div class="recipe-card bg-white rounded-2xl overflow-hidden shadow-lg" data-id="${recipe.id}">
                <img src="${recipe.image}" class="w-full h-48 object-cover">
                <div class="p-5"><h3 class="text-xl font-bold">${recipe.name}</h3></div>
              </div>
            `).join('');
            attachCardEvents();
          }
          if (emptyState) emptyState.classList.add('hidden');
        }
      } else if (nav === 'recipes') {
        currentFilter = 'all';
        currentSearch = '';
        searchInput.value = '';
        document.querySelector('.filter-chip[data-category="all"]').click();
      }
      document.getElementById('mobileDrawer').classList.add('hidden');
    });
  });
  
  // Mobile menu
  document.getElementById('mobileMenuBtn').addEventListener('click', () => {
    document.getElementById('mobileDrawer').classList.remove('hidden');
  });
  document.getElementById('closeDrawer').addEventListener('click', () => {
    document.getElementById('mobileDrawer').classList.add('hidden');
  });
  
  // Hero buttons
  document.getElementById('exploreBtn').addEventListener('click', () => {
    document.querySelector('.filter-chip[data-category="all"]').click();
    window.scrollTo({ top: 600, behavior: 'smooth' });
  });
  document.getElementById('favHeroBtn').addEventListener('click', () => {
    document.querySelector('[data-nav="favorites"]').click();
  });
  document.getElementById('logoHome').addEventListener('click', () => {
    document.querySelector('[data-nav="home"]').click();
  });
  
  // Back to top
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) backToTop.classList.remove('hidden');
    else backToTop.classList.add('hidden');
  });
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  
  // Newsletter
  document.getElementById('subscribeBtn').addEventListener('click', () => {
    const email = document.getElementById('newsletterEmail').value;
    if (email && email.includes('@')) {
      showToast('Subscribed successfully! 🎉');
      document.getElementById('newsletterEmail').value = '';
    } else {
      showToast('Please enter a valid email address', true);
    }
  });
  
  // Reset search
  if (document.getElementById('resetSearchBtn')) {
    document.getElementById('resetSearchBtn').addEventListener('click', () => {
      currentSearch = '';
      searchInput.value = '';
      currentFilter = 'all';
      document.querySelector('.filter-chip[data-category="all"]').click();
    });
  }
}

// Initialize DOM after load
document.addEventListener('DOMContentLoaded', () => {
  recipeGrid = document.getElementById('recipeGrid');
  emptyState = document.getElementById('emptyState');
  loadingSpinner = document.getElementById('loadingSpinner');
  modal = document.getElementById('recipeModal');
  modalFavoriteBtn = document.getElementById('modalFavoriteBtn');
  favCountDesktop = document.getElementById('favCountDesktop');
  favCountMobile = document.getElementById('favCountMobile');
  backToTop = document.getElementById('backToTop');
  searchInput = document.getElementById('searchInput');
  
  updateFavoriteCounters();
  renderRecipes();
  setupEventListeners();
});