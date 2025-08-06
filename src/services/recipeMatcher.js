import { enhancedRecipes } from '../data/enhancedRecipes';
import { getDaysUntilExpiry, getExpiryStatus } from '../utils/dateHelpers';

/**
 * Smart recipe matching service that matches available ingredients to recipes
 * with priority given to items close to expiry
 */
export class RecipeMatcher {
  /**
   * Find recipes that can be made with available ingredients
   * @param {Array} availableIngredients - Array of fridge items
   * @param {Object} options - Matching options
   * @returns {Array} - Array of matched recipes with scores
   */
  static findMatchingRecipes(availableIngredients, options = {}) {
    const {
      minMatchPercentage = 60,
      prioritizeExpiry = true,
      maxRecipes = 10
    } = options;

    const matches = enhancedRecipes.map(recipe => {
      const match = this.calculateRecipeMatch(recipe, availableIngredients);
      
      if (match.matchPercentage >= minMatchPercentage) {
        return {
          ...recipe,
          ...match,
          priorityScore: this.calculatePriorityScore(recipe, availableIngredients, prioritizeExpiry)
        };
      }
      return null;
    }).filter(Boolean);

    // Sort by priority score and match percentage
    return matches
      .sort((a, b) => b.priorityScore - a.priorityScore || b.matchPercentage - a.matchPercentage)
      .slice(0, maxRecipes);
  }

  /**
   * Calculate how well a recipe matches available ingredients
   * @param {Object} recipe - Recipe object
   * @param {Array} availableIngredients - Available ingredients from fridge
   * @returns {Object} - Match details
   */
  static calculateRecipeMatch(recipe, availableIngredients) {
    const recipeIngredients = recipe.ingredients;
    const availableNames = availableIngredients.map(item => item.name.toLowerCase());
    
    let matchedIngredients = [];
    let totalScore = 0;
    let maxScore = 0;

    recipeIngredients.forEach(recipeIng => {
      const recipeName = recipeIng.name.toLowerCase();
      const availableItem = availableIngredients.find(item => 
        this.isIngredientMatch(recipeName, item.name.toLowerCase())
      );

      if (availableItem) {
        const matchScore = this.calculateIngredientScore(recipeIng, availableItem);
        matchedIngredients.push({
          recipeIngredient: recipeIng,
          availableItem,
          matchScore,
          isAvailable: true
        });
        totalScore += matchScore;
      } else {
        matchedIngredients.push({
          recipeIngredient: recipeIng,
          availableItem: null,
          matchScore: 0,
          isAvailable: false
        });
      }
      
      maxScore += 100; // Max score per ingredient
    });

    const matchPercentage = maxScore > 0 ? (totalScore / maxScore) * 100 : 0;

    return {
      matchPercentage,
      matchedIngredients,
      missingIngredients: matchedIngredients.filter(item => !item.isAvailable),
      totalIngredients: recipeIngredients.length,
      matchedCount: matchedIngredients.filter(item => item.isAvailable).length
    };
  }

  /**
   * Check if two ingredients match (fuzzy matching)
   * @param {string} recipeName - Recipe ingredient name
   * @param {string} availableName - Available ingredient name
   * @returns {boolean} - Whether they match
   */
  static isIngredientMatch(recipeName, availableName) {
    // Exact match
    if (recipeName === availableName) return true;
    
    // Partial match
    if (availableName.includes(recipeName) || recipeName.includes(availableName)) return true;
    
    // Category-based matching
    const categoryMap = {
      'tomato': ['tomato', 'tomatoes', 'roma tomato', 'cherry tomato'],
      'onion': ['onion', 'onions', 'red onion', 'yellow onion', 'white onion'],
      'pepper': ['pepper', 'peppers', 'bell pepper', 'capsicum'],
      'chicken': ['chicken', 'chicken breast', 'chicken thighs', 'chicken meat']
    };
    
    for (const [key, variations] of Object.entries(categoryMap)) {
      if (variations.includes(recipeName) && variations.some(v => availableName.includes(v))) {
        return true;
      }
    }
    
    return false;
  }

  /**
   * Calculate score for ingredient match
   * @param {Object} recipeIngredient - Recipe ingredient
   * @param {Object} availableItem - Available ingredient
   * @returns {number} - Score (0-100)
   */
  static calculateIngredientScore(recipeIngredient, availableItem) {
    let score = 50; // Base score
    
    // Exact match bonus
    if (recipeIngredient.name.toLowerCase() === availableItem.name.toLowerCase()) {
      score += 30;
    }
    
    // Quantity match
    const recipeQty = recipeIngredient.quantity;
    const availableQty = availableItem.quantity;
    
    if (availableQty >= recipeQty) {
      score += 20;
    } else if (availableQty >= recipeQty * 0.5) {
      score += 10;
    }
    
    // Expiry bonus
    const daysUntilExpiry = getDaysUntilExpiry(availableItem.expiryDate);
    if (daysUntilExpiry <= 3 && daysUntilExpiry >= 0) {
      score += 15; // Bonus for items close to expiry
    }
    
    return Math.min(score, 100);
  }

  /**
   * Calculate priority score for recipe based on expiry dates
   * @param {Object} recipe - Recipe object
   * @param {Array} availableIngredients - Available ingredients
   * @param {boolean} prioritizeExpiry - Whether to prioritize expiry
   * @returns {number} - Priority score
   */
  static calculatePriorityScore(recipe, availableIngredients, prioritizeExpiry = true) {
    let score = 0;
    
    if (!prioritizeExpiry) {
      return score;
    }
    
    recipe.ingredients.forEach(recipeIng => {
      const availableItem = availableIngredients.find(item => 
        this.isIngredientMatch(recipeIng.name.toLowerCase(), item.name.toLowerCase())
      );
      
      if (availableItem) {
        const daysUntilExpiry = getDaysUntilExpiry(availableItem.expiryDate);
        
        if (daysUntilExpiry <= 3 && daysUntilExpiry >= 0) {
          score += 20; // High priority for expiring items
        } else if (daysUntilExpiry <= 7 && daysUntilExpiry >= 0) {
          score += 10; // Medium priority
        }
      }
    });
    
    return score;
  }

  /**
   * Generate automatic meal plan based on available ingredients
   * @param {Array} availableIngredients - Available ingredients
   * @param {Object} options - Planning options
   * @returns {Object} - Generated meal plan
   */
  static generateAutomaticMealPlan(availableIngredients, options = {}) {
    const {
      days = 7,
      mealsPerDay = 3,
      dietaryRestrictions = [],
      maxPrepTime = 30,
      excludeUsed = true
    } = options;

    const mealPlan = {};
    const usedRecipes = new Set();

    for (let i = 0; i < days; i++) {
      const day = daysOfWeek[i];
      mealPlan[day] = {};

      for (let j = 0; j < mealsPerDay; j++) {
        const mealType = ['breakfast', 'lunch', 'dinner'][j];
        
        const matchingRecipes = this.findMatchingRecipes(availableIngredients, {
          maxRecipes: 5,
          prioritizeExpiry: true
        });

        const suitableRecipe = matchingRecipes.find(recipe => 
          !usedRecipes.has(recipe.id) &&
          recipe.prepTime <= maxPrepTime &&
          (!excludeUsed || !recipe.used)
        );

        if (suitableRecipe) {
          mealPlan[day][mealType] = {
            recipe: suitableRecipe,
            plannedIngredients: suitableRecipe.matchedIngredients.filter(item => item.isAvailable),
            usedIngredients: [],
            isUsed: false,
            plannedDate: new Date().toISOString().split('T')[0]
          };
          usedRecipes.add(suitableRecipe.id);
        } else {
          mealPlan[day][mealType] = null;
        }
      }
    }

    return mealPlan;
  }
}

// Days of the week for reference
const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
