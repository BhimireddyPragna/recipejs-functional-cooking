const RecipeApp = (() => {
    'use strict';

    // ============================================
    // PRIVATE: DATA
    // ============================================
    const recipes = [
        {
            id: 1,
            title: "Classic Spaghetti Carbonara",
            time: 25,
            difficulty: "easy",
            description: "A creamy Italian pasta dish made with eggs, cheese, pancetta, and black pepper.",
            category: "pasta",
            ingredients: ["Spaghetti", "Eggs", "Pecorino Romano", "Pancetta", "Black Pepper"],
            steps: [
                "Boil pasta in salted water",
                {
                    text: "Prepare sauce",
                    substeps: ["Whisk eggs", "Add cheese", "Mix pepper"]
                },
                "Cook pancetta",
                "Combine pasta and sauce",
                "Serve immediately"
            ]
        },
        {
            id: 2,
            title: "Chicken Tikka Masala",
            time: 45,
            difficulty: "medium",
            description: "Tender chicken pieces in a creamy, spiced tomato sauce.",
            category: "curry",
            ingredients: ["Chicken", "Yogurt", "Tomato", "Cream", "Spices"],
            steps: [
                "Marinate chicken",
                {
                    text: "Make sauce",
                    substeps: [
                        "Heat oil",
                        "Add spices",
                        {
                            text: "Simmer base",
                            substeps: ["Add tomato", "Cook slowly"]
                        }
                    ]
                },
                "Grill chicken",
                "Combine and cook",
                "Serve hot"
            ]
        },
        {
            id: 3,
            title: "Homemade Croissants",
            time: 180,
            difficulty: "hard",
            description: "Buttery, flaky French pastries.",
            category: "baking",
            ingredients: ["Flour", "Butter", "Yeast", "Milk", "Sugar"],
            steps: ["Prepare dough", "Layer butter", "Fold and chill", "Shape", "Bake"]
        },
        {
            id: 4,
            title: "Greek Salad",
            time: 15,
            difficulty: "easy",
            description: "Fresh vegetables with feta and olives.",
            category: "salad",
            ingredients: ["Tomatoes", "Cucumber", "Feta", "Olives", "Olive Oil"],
            steps: ["Chop vegetables", "Add feta", "Add olives", "Dress and toss"]
        },
        {
            id: 5,
            title: "Beef Wellington",
            time: 120,
            difficulty: "hard",
            description: "Beef fillet wrapped in pastry.",
            category: "meat",
            ingredients: ["Beef", "Mushrooms", "Pastry", "Prosciutto"],
            steps: ["Sear beef", "Prepare duxelles", "Wrap beef", "Bake"]
        },
        {
            id: 6,
            title: "Vegetable Stir Fry",
            time: 20,
            difficulty: "easy",
            description: "Quick mixed vegetables.",
            category: "vegetarian",
            ingredients: ["Broccoli", "Carrot", "Bell Pepper", "Soy Sauce"],
            steps: ["Chop vegetables", "Heat wok", "Stir fry", "Add sauce"]
        },
        {
            id: 7,
            title: "Pad Thai",
            time: 30,
            difficulty: "medium",
            description: "Thai rice noodle dish.",
            category: "noodles",
            ingredients: ["Rice noodles", "Shrimp", "Peanuts", "Eggs"],
            steps: ["Soak noodles", "Cook shrimp", "Add noodles", "Toss sauce"]
        },
        {
            id: 8,
            title: "Margherita Pizza",
            time: 60,
            difficulty: "medium",
            description: "Classic Italian pizza.",
            category: "pizza",
            ingredients: ["Flour", "Tomato", "Mozzarella", "Basil"],
            steps: ["Prepare dough", "Add toppings", "Bake pizza"]
        }
    ];

    // ============================================
    // PRIVATE: STATE
    // ============================================
    let currentFilter = 'all';
    let currentSort = 'none';
    let searchQuery = '';
    let favorites = JSON.parse(localStorage.getItem('recipeFavorites')) || [];
    let debounceTimer;

    // ============================================
    // PRIVATE: DOM REFERENCES
    // ============================================
    const recipeContainer = document.querySelector('#recipe-container');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const sortButtons = document.querySelectorAll('.sort-btn');
    const searchInput = document.querySelector('#search-input');
    const clearSearchBtn = document.querySelector('#clear-search');
    const recipeCountDisplay = document.querySelector('#recipe-count');

    // ============================================
    // PRIVATE: PURE FILTER FUNCTIONS
    // ============================================
    const filterByDifficulty = (recipes, level) =>
        recipes.filter(r => r.difficulty === level);

    const filterByTime = (recipes, maxTime) =>
        recipes.filter(r => r.time < maxTime);

    const filterBySearch = (recipes, query) => {
        if (!query.trim()) return recipes;

        const lowerQuery = query.toLowerCase().trim();

        return recipes.filter(recipe =>
            recipe.title.toLowerCase().includes(lowerQuery) ||
            recipe.description.toLowerCase().includes(lowerQuery) ||
            recipe.ingredients.some(ing =>
                ing.toLowerCase().includes(lowerQuery)
            )
        );
    };

    const filterFavorites = (recipes) =>
        recipes.filter(recipe => favorites.includes(recipe.id));

    const applyFilter = (recipes, filterType) => {
        switch (filterType) {
            case 'easy':
            case 'medium':
            case 'hard':
                return filterByDifficulty(recipes, filterType);
            case 'quick':
                return filterByTime(recipes, 30);
            case 'favorites':
                return filterFavorites(recipes);
            default:
                return recipes;
        }
    };

    // ============================================
    // PRIVATE: SORT FUNCTIONS
    // ============================================
    const applySort = (recipes, sortType) => {
        if (sortType === 'name') {
            return [...recipes].sort((a, b) =>
                a.title.localeCompare(b.title)
            );
        }

        if (sortType === 'time') {
            return [...recipes].sort((a, b) => a.time - b.time);
        }

        return recipes;
    };

    // ============================================
    // PRIVATE: RENDER FUNCTIONS
    // ============================================
    const renderSteps = (steps) => `
        <ul class="steps-list">
            ${steps.map(step =>
                typeof step === 'string'
                    ? `<li>${step}</li>`
                    : `<li>${step.text}${renderSteps(step.substeps)}</li>`
            ).join('')}
        </ul>
    `;

    const createRecipeCard = (recipe) => {
        const isFavorited = favorites.includes(recipe.id);

        return `
            <div class="recipe-card" data-id="${recipe.id}">
                <button class="favorite-btn"
                        data-recipe-id="${recipe.id}">
                    ${isFavorited ? '❤️' : '🤍'}
                </button>

                <h3>${recipe.title}</h3>
                <p>${recipe.description}</p>
                <div class="recipe-meta">
                    <span>⏱️ ${recipe.time} min</span>
                    <span class="difficulty ${recipe.difficulty}">
                        ${recipe.difficulty}
                    </span>
                </div>

                <button class="toggle-btn" data-toggle="steps">Show Steps</button>
                <button class="toggle-btn" data-toggle="ingredients">Show Ingredients</button>

                <div class="steps-container">${renderSteps(recipe.steps)}</div>
                <div class="ingredients-container">
                    <ul>
                        ${recipe.ingredients.map(i => `<li>${i}</li>`).join('')}
                    </ul>
                </div>
            </div>
        `;
    };

    const renderRecipes = (recipes) => {
        recipeContainer.innerHTML =
            recipes.map(createRecipeCard).join('');
    };

    // ============================================
    // PRIVATE: UI HELPERS
    // ============================================
    const updateRecipeCounter = (showing, total) => {
        recipeCountDisplay.textContent =
            `Showing ${showing} of ${total} recipes`;
    };

    const updateDisplay = () => {
        let result = filterBySearch(recipes, searchQuery);
        result = applyFilter(result, currentFilter);
        result = applySort(result, currentSort);

        updateRecipeCounter(result.length, recipes.length);
        renderRecipes(result);
    };

    // ============================================
    // PRIVATE: FAVORITES MANAGEMENT
    // ============================================
    const saveFavorites = () =>
        localStorage.setItem('recipeFavorites', JSON.stringify(favorites));

    const toggleFavorite = (id) => {
        id = Number(id);

        favorites = favorites.includes(id)
            ? favorites.filter(f => f !== id)
            : [...favorites, id];

        saveFavorites();
        updateDisplay();
    };

    // ============================================
    // PRIVATE: EVENT HANDLERS
    // ============================================
    const handleToggleClick = (e) => {
        if (!e.target.classList.contains('toggle-btn')) return;

        const container = e.target
            .closest('.recipe-card')
            .querySelector(`.${e.target.dataset.toggle}-container`);

        container.classList.toggle('visible');
    };

    const handleFavoriteClick = (e) => {
        if (!e.target.classList.contains('favorite-btn')) return;
        toggleFavorite(e.target.dataset.recipeId);
    };

    const handleSearchInput = (e) => {
        clearTimeout(debounceTimer);

        debounceTimer = setTimeout(() => {
            searchQuery = e.target.value;
            updateDisplay();
        }, 300);
    };

    const handleFilterClick = (e) => {
        currentFilter = e.target.dataset.filter;
        updateDisplay();
    };

    const handleSortClick = (e) => {
        currentSort = e.target.dataset.sort;
        updateDisplay();
    };

    // ============================================
    // PRIVATE: INIT
    // ============================================
    const init = () => {
        filterButtons.forEach(b => b.addEventListener('click', handleFilterClick));
        sortButtons.forEach(b => b.addEventListener('click', handleSortClick));
        recipeContainer.addEventListener('click', handleToggleClick);
        recipeContainer.addEventListener('click', handleFavoriteClick);
        searchInput?.addEventListener('input', handleSearchInput);

        updateDisplay();
        console.log('✅ RecipeJS fully loaded!');
    };

    return { init };
})();

RecipeApp.init();
