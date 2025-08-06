// Default meal plan structure
export const defaultMealPlan = {
  Monday: {
    breakfast: null,
    lunch: null,
    dinner: null
  },
  Tuesday: {
    breakfast: null,
    lunch: null,
    dinner: null
  },
  Wednesday: {
    breakfast: null,
    lunch: null,
    dinner: null
  },
  Thursday: {
    breakfast: null,
    lunch: null,
    dinner: null
  },
  Friday: {
    breakfast: null,
    lunch: null,
    dinner: null
  },
  Saturday: {
    breakfast: null,
    lunch: null,
    dinner: null
  },
  Sunday: {
    breakfast: null,
    lunch: null,
    dinner: null
  }
};

// Meal types for dropdown
export const mealTypes = ['breakfast', 'lunch', 'dinner'];

// Days of the week
export const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

// Helper function to create empty meal slot
export const createEmptyMealSlot = () => ({
  recipe: null,
  plannedIngredients: [],
  usedIngredients: [],
  isUsed: false,
  plannedDate: null,
  notes: ''
});

// Helper function to calculate shopping list
export const calculateShoppingList = (mealPlan, fridgeItems) => {
  const allPlannedIngredients = [];
  Object.values(mealPlan).forEach(day => {
    Object.values(day).forEach(meal => {
      if (meal?.recipe) {
        meal.recipe.ingredients.forEach(ingredient => {
          allPlannedIngredients.push({
            ...ingredient,
            recipeName: meal.recipe.name
          });
        });
      }
    });
  });

  // Group ingredients by name and sum quantities
  const ingredientMap = {};
  allPlannedIngredients.forEach(ingredient => {
    const key = ingredient.name.toLowerCase();
    if (!ingredientMap[key]) {
      ingredientMap[key] = {
        ...ingredient,
        quantity: 0
      };
    }
    ingredientMap[key].quantity += ingredient.quantity;
  });

  // Filter out ingredients already in fridge
  const shoppingList = Object.values(ingredientMap).filter(ingredient => {
    const fridgeItem = fridgeItems.find(item => 
      item.name.toLowerCase() === ingredient.name.toLowerCase()
    );
    return !fridgeItem || fridgeItem.quantity < ingredient.quantity;
  });

  // Adjust quantities based on fridge inventory
  return shoppingList.map(ingredient => {
    const fridgeItem = fridgeItems.find(item => 
      item.name.toLowerCase() === ingredient.name.toLowerCase()
    );
    if (fridgeItem) {
      return {
        ...ingredient,
        quantity: ingredient.quantity - fridgeItem.quantity
      };
    }
    return ingredient;
  });
};

// Helper function to save meal plan to localStorage
export const saveMealPlan = (mealPlan) => {
  localStorage.setItem('mealPlan', JSON.stringify(mealPlan));
};

// Helper function to load meal plan from localStorage
export const loadMealPlan = () => {
  const saved = localStorage.getItem('mealPlan');
  return saved ? JSON.parse(saved) : null;
};

// Helper function to clear meal plan
export const clearMealPlan = () => {
  localStorage.removeItem('mealPlan');
};

// Helper function to get meals for a specific day
export const getMealsForDay = (mealPlan, day) => {
  return mealPlan[day] || null;
};

// Helper function to add a recipe to meal plan
export const addRecipeToMealPlan = (mealPlan, day, mealType, recipe) => {
  if (!mealPlan[day]) {
    throw new Error(`Invalid day: ${day}`);
  }
  if (!mealTypes.includes(mealType)) {
    throw new Error(`Invalid meal type: ${mealType}`);
  }
  
  const newMealPlan = { ...mealPlan };
  newMealPlan[day][mealType] = {
    recipe,
    plannedIngredients: [...recipe.ingredients],
    usedIngredients: [],
    isUsed: false,
    plannedDate: new Date().toISOString().split('T')[0],
    notes: ''
  };
  
  return newMealPlan;
};

// Helper function to remove a recipe from meal plan
export const removeRecipeFromMealPlan = (mealPlan, day, mealType) => {
  if (!mealPlan[day] || !mealTypes.includes(mealType)) {
    return mealPlan;
  }
  
  const newMealPlan = { ...mealPlan };
  newMealPlan[day][mealType] = null;
  
  return newMealPlan;
};

// Helper function to mark a meal as used
export const markMealAsUsed = (mealPlan, day, mealType) => {
  if (!mealPlan[day] || !mealPlan[day][mealType]) {
    return mealPlan;
  }
  
  const newMealPlan = { ...mealPlan };
  newMealPlan[day][mealType] = {
    ...newMealPlan[day][mealType],
    isUsed: true,
    usedIngredients: [...newMealPlan[day][mealType].plannedIngredients]
  };
  
  return newMealPlan;
};
