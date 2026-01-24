// app.js

// Recipe data
const recipes = [
    {
        id: 1,
        title: "Classic Spaghetti Carbonara",
        time: 25,
        difficulty: "easy",
        description: "A creamy Italian pasta dish made with eggs, cheese, pancetta, and black pepper.",
        category: "pasta",
    },
    {
        id: 2,
        title: "Chicken Tikka Masala",
        time: 45,
        difficulty: "medium",
        description: "Tender chicken pieces in a creamy, spiced tomato sauce.",
        category: "curry",
    },
    {
        id: 3,
        title: "Homemade Croissants",
        time: 180,
        difficulty: "hard",
        description: "Buttery, flaky French pastries that require patience but deliver amazing results.",
        category: "baking",
    },
    {
        id: 4,
        title: "Greek Salad",
        time: 15,
        difficulty: "easy",
        description: "Fresh vegetables, feta cheese, and olives tossed in olive oil and herbs.",
        category: "salad",
    },
    {
        id: 5,
        title: "Beef Wellington",
        time: 120,
        difficulty: "hard",
        description: "Tender beef fillet coated with mushroom duxelles and wrapped in puff pastry.",
        category: "meat",
    },
    {
        id: 6,
        title: "Vegetable Stir Fry",
        time: 20,
        difficulty: "easy",
        description: "Colorful mixed vegetables cooked quickly in a savory sauce.",
        category: "vegetarian",
    },
    {
        id: 7,
        title: "Pad Thai",
        time: 30,
        difficulty: "medium",
        description: "Thai stir-fried rice noodles with shrimp, peanuts, and tangy tamarind sauce.",
        category: "noodles",
    },
    {
        id: 8,
        title: "Margherita Pizza",
        time: 60,
        difficulty: "medium",
        description: "Classic Italian pizza with fresh mozzarella, tomatoes, and basil.",
        category: "pizza",
    },
];

// DOM Selection
const recipeContainer = document.querySelector('#recipe-container');

// Create recipe card
const createRecipeCard = (recipe) => {
    return `
        <div class="recipe-card" data-id="${recipe.id}">
            <h3>${recipe.title}</h3>
            <div class="recipe-meta">
                <span>⏱️ ${recipe.time} min</span>
                <span class="difficulty ${recipe.difficulty}">
                    ${recipe.difficulty}
                </span>
            </div>
            <p>${recipe.description}</p>
        </div>
    `;
};

// Render recipes
const renderRecipes = (recipesToRender) => {
    const allCardsHTML = recipesToRender
        .map(createRecipeCard)
        .join('');

    recipeContainer.innerHTML = allCardsHTML;
};

// Initialize app
renderRecipes(recipes);
// app.js (PART 2 ADDITIONS)

// ---------- STATE ----------
let currentFilter = 'all';
let currentSort = 'none';

// ---------- DOM ----------
const filterButtons = document.querySelectorAll('[data-filter]');
const sortButtons = document.querySelectorAll('[data-sort]');

// ---------- PURE FILTER FUNCTIONS ----------
const filterByDifficulty = (recipes, level) =>
    recipes.filter(r => r.difficulty === level);

const filterByTime = (recipes, maxTime) =>
    recipes.filter(r => r.time < maxTime);

const applyFilter = (recipes, filterType) => {
    switch (filterType) {
        case 'easy':
        case 'medium':
        case 'hard':
            return filterByDifficulty(recipes, filterType);
        case 'quick':
            return filterByTime(recipes, 30);
        default:
            return recipes;
    }
};

// ---------- PURE SORT FUNCTIONS ----------
const sortByName = (recipes) =>
    [...recipes].sort((a, b) => a.title.localeCompare(b.title));

const sortByTime = (recipes) =>
    [...recipes].sort((a, b) => a.time - b.time);

const applySort = (recipes, sortType) => {
    switch (sortType) {
        case 'name':
            return sortByName(recipes);
        case 'time':
            return sortByTime(recipes);
        default:
            return recipes;
    }
};

// ---------- UPDATE UI ----------
const updateActiveButtons = () => {
    filterButtons.forEach(btn => {
        btn.classList.toggle(
            'active',
            btn.dataset.filter === currentFilter
        );
    });

    sortButtons.forEach(btn => {
        btn.classList.toggle(
            'active',
            btn.dataset.sort === currentSort
        );
    });
};

// ---------- MAIN PIPELINE ----------
const updateDisplay = () => {
    let result = recipes;
    result = applyFilter(result, currentFilter);
    result = applySort(result, currentSort);
    renderRecipes(result);

    console.log(
        `Displaying ${result.length} recipes (Filter: ${currentFilter}, Sort: ${currentSort})`
    );
};

// ---------- EVENT HANDLERS ----------
const handleFilterClick = (e) => {
    currentFilter = e.target.dataset.filter;
    updateActiveButtons();
    updateDisplay();
};

const handleSortClick = (e) => {
    currentSort = e.target.dataset.sort;
    updateActiveButtons();
    updateDisplay();
};

// ---------- LISTENERS ----------
const setupEventListeners = () => {
    filterButtons.forEach(btn =>
        btn.addEventListener('click', handleFilterClick)
    );

    sortButtons.forEach(btn =>
        btn.addEventListener('click', handleSortClick)
    );
};

// ---------- INIT ----------
setupEventListeners();
updateDisplay();
// app.js (PART 3 – FULL FILE)

const RecipeApp = (() => {
    console.log('RecipeApp initializing...');

    // ---------- DATA ----------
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

    // ---------- STATE ----------
    let currentFilter = 'all';
    let currentSort = 'none';

    // ---------- DOM ----------
    const recipeContainer = document.querySelector('#recipe-container');
    const filterButtons = document.querySelectorAll('[data-filter]');
    const sortButtons = document.querySelectorAll('[data-sort]');

    // ---------- RECURSION ----------
    const renderSteps = (steps) => {
        return `
            <ul class="steps-list">
                ${steps.map(step => {
                    if (typeof step === 'string') {
                        return `<li class="step-item">${step}</li>`;
                    }
                    return `
                        <li class="step-item">
                            ${step.text}
                            <ul class="substeps">
                                ${renderSteps(step.substeps)}
                            </ul>
                        </li>
                    `;
                }).join('')}
            </ul>
        `;
    };

    // ---------- CARD ----------
    const createRecipeCard = (recipe) => `
        <div class="recipe-card" data-id="${recipe.id}">
            <h3>${recipe.title}</h3>
            <div class="recipe-meta">
                <span>⏱️ ${recipe.time} min</span>
                <span class="difficulty ${recipe.difficulty}">${recipe.difficulty}</span>
            </div>
            <p>${recipe.description}</p>

            <button class="toggle-btn" data-toggle="steps">Show Steps</button>
            <button class="toggle-btn" data-toggle="ingredients">Show Ingredients</button>

            <div class="steps-container">
                ${renderSteps(recipe.steps)}
            </div>

            <div class="ingredients-container">
                <ul class="ingredients-list">
                    ${recipe.ingredients.map(i => `<li>${i}</li>`).join('')}
                </ul>
            </div>
        </div>
    `;

    // ---------- FILTER / SORT ----------
    const applyFilter = (list) => {
        if (currentFilter === 'quick') return list.filter(r => r.time < 30);
        if (['easy', 'medium', 'hard'].includes(currentFilter))
            return list.filter(r => r.difficulty === currentFilter);
        return list;
    };

    const applySort = (list) => {
        if (currentSort === 'name') return [...list].sort((a, b) => a.title.localeCompare(b.title));
        if (currentSort === 'time') return [...list].sort((a, b) => a.time - b.time);
        return list;
    };

    // ---------- UI ----------
    const renderRecipes = (list) => {
        recipeContainer.innerHTML = list.map(createRecipeCard).join('');
    };

    const updateActiveButtons = () => {
        filterButtons.forEach(b => b.classList.toggle('active', b.dataset.filter === currentFilter));
        sortButtons.forEach(b => b.classList.toggle('active', b.dataset.sort === currentSort));
    };

    const updateDisplay = () => {
        let result = applyFilter(recipes);
        result = applySort(result);
        renderRecipes(result);
    };

    // ---------- EVENTS ----------
    const handleToggleClick = (e) => {
        if (!e.target.classList.contains('toggle-btn')) return;

        const card = e.target.closest('.recipe-card');
        const type = e.target.dataset.toggle;
        const container = card.querySelector(`.${type}-container`);

        container.classList.toggle('visible');
        e.target.textContent = container.classList.contains('visible')
            ? `Hide ${type.charAt(0).toUpperCase() + type.slice(1)}`
            : `Show ${type.charAt(0).toUpperCase() + type.slice(1)}`;
    };

    const setupEventListeners = () => {
        filterButtons.forEach(btn =>
            btn.addEventListener('click', () => {
                currentFilter = btn.dataset.filter;
                updateActiveButtons();
                updateDisplay();
            })
        );

        sortButtons.forEach(btn =>
            btn.addEventListener('click', () => {
                currentSort = btn.dataset.sort;
                updateActiveButtons();
                updateDisplay();
            })
        );

        recipeContainer.addEventListener('click', handleToggleClick);
        console.log('Event listeners attached!');
    };

    // ---------- INIT ----------
    const init = () => {
        setupEventListeners();
        updateDisplay();
        console.log('RecipeApp ready!');
    };

    return { init };
})();

RecipeApp.init();


