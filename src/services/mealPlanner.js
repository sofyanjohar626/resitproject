import { RecipeMatcher } from './recipeMatcher';
import { defaultMealPlan, saveMealPlan, loadMealPlan } from '../data/mealPlan';
import { getDaysUntilExpiry, isExpired } from '../utils/dateHelpers';

/**
 * Meal Planner Service
 * Handles meal plan generation, updates, and syncing with fridge and waste tracker
 */
export class MealPlannerService {
  constructor(fridgeItems, wasteTrackerService) {
    this.fridgeItems = fridgeItems;
    this.wasteTrackerService = wasteTrackerService;
    this.mealPlan = loadMealPlan() || defaultMealPlan;
  }

  /**
   * Generate automatic meal plan based on current fridge inventory
   */
  generateMealPlan() {
    this.mealPlan = RecipeMatcher.generateAutomaticMealPlan(this.fridgeItems, {
      days: 7,
      mealsPerDay: 3,
      prioritizeExpiry: true
    });
    saveMealPlan(this.mealPlan);
    return this.mealPlan;
  }

  /**
   * Swap a recipe for a specific day and meal type
   * @param {string} day - Day of the week
   * @param {string} mealType - breakfast, lunch, or dinner
   * @param {object} newRecipe - New recipe object
   */
  swapRecipe(day, mealType, newRecipe) {
    if (!this.mealPlan[day]) {
      this.mealPlan[day] = {};
    }
    this.mealPlan[day][mealType] = {
      recipe: newRecipe,
      plannedIngredients: newRecipe.ingredients.map(ing => ({
        ...ing,
        status: this.getIngredientStatus(ing)
      })),
      usedIngredients: [],
      isUsed: false,
      plannedDate: new Date().toISOString().split('T')[0]
    };
    saveMealPlan(this.mealPlan);
  }

  /**
   * Mark ingredients as used for a specific meal
   * @param {string} day
   * @param {string} mealType
   */
  markIngredientsUsed(day, mealType) {
    const meal = this.mealPlan[day]?.[mealType];
    if (!meal || meal.isUsed) return;

    meal.isUsed = true;
    meal.usedIngredients = [...meal.plannedIngredients];
    meal.usedIngredients.forEach(ingredient => {
      ingredient.status = 'used';
    });

    // Update fridge inventory quantities
    meal.usedIngredients.forEach(ingredient => {
      const fridgeItem = this.fridgeItems.find(item =>
        item.name.toLowerCase() === ingredient.name.toLowerCase()
      );
      if (fridgeItem) {
        fridgeItem.quantity = Math.max(fridgeItem.quantity - ingredient.quantity, 0);
      }
    });

    saveMealPlan(this.mealPlan);
  }

  /**
   * Check for expired items and log them to waste tracker
   */
  checkAndLogExpiredItems() {
    this.fridgeItems.forEach(item => {
      if (isExpired(item.expiryDate) && item.quantity > 0) {
        this.wasteTrackerService.logWaste(item);
        item.quantity = 0; // Remove expired quantity from fridge
      }
    });
  }

  /**
   * Check ingredient status based on expiry
   * @param {object} ingredient
   */
  getIngredientStatus(ingredient) {
    const fridgeItem = this.fridgeItems.find(item =>
      item.name.toLowerCase() === ingredient.name.toLowerCase()
    );
    if (!fridgeItem) return 'missing';

    const daysUntilExpiry = getDaysUntilExpiry(fridgeItem.expiryDate);
    if (daysUntilExpiry < 0) return 'expired';
    if (daysUntilExpiry <= 2) return 'warning';
    return 'fresh';
  }

  /**
   * Save current meal plan to localStorage
   */
  save() {
    saveMealPlan(this.mealPlan);
  }

  /**
   * Load meal plan from localStorage
   */
  load() {
    this.mealPlan = loadMealPlan() || defaultMealPlan;
    return this.mealPlan;
  }
}
