export const enhancedRecipes = [
  {
    id: 1,
    name: "Scrambled Eggs on Toast",
    description: "Quick and protein-rich breakfast",
    ingredients: [
      { name: "eggs", quantity: 2, unit: "pieces", category: "dairy", priority: "high" },
      { name: "bread", quantity: 2, unit: "slices", category: "grains", priority: "medium" },
      { name: "butter", quantity: 1, unit: "tbsp", category: "dairy", priority: "low" },
      { name: "salt", quantity: 1, unit: "pinch", category: "condiments", priority: "low" },
      { name: "pepper", quantity: 1, unit: "pinch", category: "condiments", priority: "low" }
    ],
    steps: [
      "Toast bread until golden",
      "Whisk eggs with salt and pepper",
      "Melt butter in pan",
      "Cook eggs on low heat until fluffy",
      "Serve on toast"
    ],
    prepTime: 5,
    difficulty: "Easy",
    category: "Breakfast",
    tags: ["vegetarian", "quick", "protein-rich"],
    nutritionalInfo: { calories: 300, protein: 15, carbs: 25, fat: 12 },
    servings: 1,
    mealTypes: ["breakfast", "brunch"]
  },
  {
    id: 2,
    name: "Pasta Aglio e Olio",
    description: "Simple Italian garlic and oil pasta",
    ingredients: [
      { name: "spaghetti", quantity: 200, unit: "g", category: "grains", priority: "high" },
      { name: "garlic", quantity: 4, unit: "cloves", category: "vegetables", priority: "medium" },
      { name: "olive oil", quantity: 0.25, unit: "cup", category: "condiments", priority: "medium" },
      { name: "red pepper flakes", quantity: 1, unit: "tsp", category: "spices", priority: "low" },
      { name: "parsley", quantity: 2, unit: "tbsp", category: "herbs", priority: "low" },
      { name: "salt", quantity: 1, unit: "tsp", category: "condiments", priority: "low" }
    ],
    steps: [
      "Cook pasta al dente",
      "Sauté garlic in olive oil",
      "Add red pepper flakes",
      "Toss pasta with garlic oil",
      "Garnish with parsley"
    ],
    prepTime: 15,
    difficulty: "Easy",
    category: "Dinner",
    tags: ["vegetarian", "quick", "italian"],
    nutritionalInfo: { calories: 450, protein: 8, carbs: 65, fat: 18 },
    servings: 2,
    mealTypes: ["lunch", "dinner"]
  },
  {
    id: 3,
    name: "Greek Salad",
    description: "Fresh Mediterranean salad",
    ingredients: [
      { name: "tomatoes", quantity: 2, unit: "pieces", category: "vegetables", priority: "high" },
      { name: "cucumber", quantity: 1, unit: "piece", category: "vegetables", priority: "high" },
      { name: "red onion", quantity: 0.5, unit: "piece", category: "vegetables", priority: "medium" },
      { name: "feta cheese", quantity: 100, unit: "g", category: "dairy", priority: "medium" },
      { name: "olives", quantity: 10, unit: "pieces", category: "condiments", priority: "low" },
      { name: "olive oil", quantity: 2, unit: "tbsp", category: "condiments", priority: "low" },
      { name: "lemon juice", quantity: 1, unit: "tbsp", category: "condiments", priority: "low" }
    ],
    steps: [
      "Dice tomatoes and cucumber",
      "Thinly slice onion",
      "Combine vegetables",
      "Add feta and olives",
      "Dress with oil and lemon"
    ],
    prepTime: 10,
    difficulty: "Easy",
    category: "Salad",
    tags: ["vegetarian", "healthy", "mediterranean"],
    nutritionalInfo: { calories: 200, protein: 8, carbs: 15, fat: 14 },
    servings: 2,
    mealTypes: ["lunch", "side"]
  },
  {
    id: 4,
    name: "Chicken Stir Fry",
    description: "Quick and healthy mixed vegetables with chicken",
    ingredients: [
      { name: "chicken breast", quantity: 200, unit: "g", category: "meat", priority: "high" },
      { name: "bell pepper", quantity: 1, unit: "piece", category: "vegetables", priority: "high" },
      { name: "carrot", quantity: 1, unit: "piece", category: "vegetables", priority: "medium" },
      { name: "broccoli", quantity: 1, unit: "head", category: "vegetables", priority: "medium" },
      { name: "soy sauce", quantity: 2, unit: "tbsp", category: "condiments", priority: "low" },
      { name: "oil", quantity: 1, unit: "tbsp", category: "condiments", priority: "low" },
      { name: "garlic", quantity: 2, unit: "cloves", category: "vegetables", priority: "low" },
      { name: "ginger", quantity: 1, unit: "tsp", category: "spices", priority: "low" }
    ],
    steps: [
      "Chop vegetables",
      "Heat oil in pan",
      "Stir fry garlic and ginger",
      "Add vegetables and cook 5 minutes",
      "Add soy sauce and serve"
    ],
    prepTime: 15,
    difficulty: "Easy",
    category: "Dinner",
    tags: ["healthy", "quick", "asian"],
    nutritionalInfo: { calories: 350, protein: 30, carbs: 20, fat: 15 },
    servings: 2,
    mealTypes: ["lunch", "dinner"]
  },
  {
    id: 5,
    name: "Banana Smoothie",
    description: "Healthy and filling breakfast drink",
    ingredients: [
      { name: "banana", quantity: 1, unit: "piece", category: "fruits", priority: "high" },
      { name: "milk", quantity: 1, unit: "cup", category: "dairy", priority: "medium" },
      { name: "honey", quantity: 1, unit: "tbsp", category: "condiments", priority: "low" },
      { name: "yogurt", quantity: 0.5, unit: "cup", category: "dairy", priority: "medium" },
      { name: "ice cubes", quantity: 4, unit: "pieces", category: "beverages", priority: "low" }
    ],
    steps: [
      "Peel and slice banana",
      "Add all ingredients to blender",
      "Blend until smooth",
      "Serve immediately"
    ],
    prepTime: 3,
    difficulty: "Easy",
    category: "Drink",
    tags: ["healthy", "quick", "breakfast"],
    nutritionalInfo: { calories: 250, protein: 8, carbs: 45, fat: 5 },
    servings: 1,
    mealTypes: ["breakfast", "snack"]
  }
];

// Helper function to get recipes by meal type
export const getRecipesByMealType = (mealType) => {
  return enhancedRecipes.filter(recipe => recipe.mealTypes.includes(mealType));
};

// Helper function to get recipes by ingredients
export const getRecipesByIngredients = (availableIngredients) => {
  return enhancedRecipes.filter(recipe => {
    const recipeIngredients = recipe.ingredients.map(ing => ing.name.toLowerCase());
    const available = availableIngredients.map(item => item.name.toLowerCase());
    return recipeIngredients.some(ing => available.some(avail => ing.includes(avail)));
  });
};

// Helper function to calculate ingredient match score
export const calculateIngredientMatch = (recipe, availableIngredients) => {
  const recipeIngredients = recipe.ingredients.map(ing => ing.name.toLowerCase());
  const available = availableIngredients.map(item => item.name.toLowerCase());
  
  const matches = recipeIngredients.filter(ing => 
    available.some(avail => ing.includes(avail))
  );
  
  return (matches.length / recipeIngredients.length) * 100;
};
