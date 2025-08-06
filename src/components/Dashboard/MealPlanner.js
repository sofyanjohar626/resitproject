import React, { useState, useEffect } from 'react';
import { RecipeMatcher } from '../../services/recipeMatcher';
import { saveMealPlan, loadMealPlan } from '../../data/mealPlan';
import { getDaysUntilExpiry, getExpiryStatus } from '../../utils/dateHelpers';

const MealPlanner = ({ fridgeItems = [], onUpdate }) => {
  const [mealPlan, setMealPlan] = useState(loadMealPlan() || {});
  const [shoppingList, setShoppingList] = useState([]);
  const [checkedItems, setCheckedItems] = useState({});
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (fridgeItems && fridgeItems.length > 0) {
      const matchingRecipes = RecipeMatcher.findMatchingRecipes(fridgeItems, {
        maxRecipes: 10,
        prioritizeExpiry: true
      });
      setMealPlan(matchingRecipes);
    } else {
      setMealPlan({});
    }
  }, [fridgeItems]);

  useEffect(() => {
    // Generate shopping list from meal plan
    const generateShoppingList = () => {
      const ingredients = new Map();
      
      Object.keys(mealPlan).forEach(day => {
        Object.keys(mealPlan[day]).forEach(mealType => {
          const meal = mealPlan[day][mealType];
          if (meal && meal.recipe && meal.recipe.ingredients) {
            meal.recipe.ingredients.forEach(ingredient => {
              const key = `${ingredient.name.toLowerCase()}_${ingredient.unit || 'unit'}`;
              if (ingredients.has(key)) {
                const existing = ingredients.get(key);
                existing.quantity += parseFloat(ingredient.quantity) || 1;
              } else {
                ingredients.set(key, {
                  name: ingredient.name,
                  quantity: parseFloat(ingredient.quantity) || 1,
                  unit: ingredient.unit || 'unit',
                  recipeName: meal.recipe.name
                });
              }
            });
          }
        });
      });
      
      return Array.from(ingredients.values());
    };

    const newShoppingList = generateShoppingList();
    setShoppingList(newShoppingList);
  }, [mealPlan]);

  const handleSwapRecipe = (day, mealType, newRecipe) => {
    const updatedPlan = { ...mealPlan };
    updatedPlan[day][mealType] = {
      recipe: newRecipe,
      plannedIngredients: newRecipe.ingredients.map(ing => ({
        ...ing,
        status: getExpiryStatus(ing.expiryDate)
      })),
      usedIngredients: [],
      isUsed: false
    };
    setMealPlan(updatedPlan);
    saveMealPlan(updatedPlan);
  };

  const handleMarkAsUsed = (day, mealType) => {
    const updatedPlan = { ...mealPlan };
    updatedPlan[day][mealType].isUsed = true;
    setMealPlan(updatedPlan);
    saveMealPlan(updatedPlan);
  };

  const handleToggleItem = (itemName) => {
    setCheckedItems(prev => ({
      ...prev,
      [itemName]: !prev[itemName]
    }));
  };

  return (
    <div className="meal-planner-container">
      <div className="meal-planner-header">
        <div>
          <h1>Meal Planner</h1>
          <p className="meal-planner-subtitle">Plan your week with fresh, delicious meals</p>
        </div>
        <div className="meal-planner-controls">
          <button 
            className="btn btn-primary"
            onClick={() => {
              if (fridgeItems && fridgeItems.length > 0) {
                setMealPlan(RecipeMatcher.generateAutomaticMealPlan(fridgeItems));
              } else {
                alert('Add some items to your fridge first to generate a meal plan!');
              }
            }}
            disabled={!fridgeItems || fridgeItems.length === 0}
          >
            Generate Plan
          </button>
        </div>
      </div>
      
      {fridgeItems && fridgeItems.length === 0 && (
        <div className="empty-fridge-message">
          <h3>Your fridge is empty!</h3>
          <p>Add some items to your fridge to start planning meals.</p>
        </div>
      )}
      
      <div className="meal-planner-content">
        <div className="weekly-calendar">
          <div className="calendar-header">
            <h2>Weekly Meal Plan</h2>
            <div className="calendar-legend">
              <span className="legend-item fresh">Fresh</span>
              <span className="legend-item warning">Expiring Soon</span>
              <span className="legend-item expired">Expired</span>
            </div>
          </div>
          
          <div className="calendar-grid">
            {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) => (
              <div key={day} className="day-column">
                <div className="day-header">
                  <h3 className="day-name">{day}</h3>
                  <p className="day-date">Today</p>
                </div>
                <div className="meal-slots">
                  {['breakfast', 'lunch', 'dinner'].map(mealType => (
                    <div key={mealType} className="meal-slot">
                      <h4 className="meal-type">{mealType.charAt(0).toUpperCase() + mealType.slice(1)}</h4>
                      {mealPlan[day]?.[mealType] ? (
                        <div className={`meal-card ${mealPlan[day][mealType].isUsed ? 'used' : ''}`}>
                          <h5 className="recipe-name">{mealPlan[day][mealType].recipe?.name || 'Recipe'}</h5>
                          <p className="recipe-details">{mealPlan[day][mealType].recipe?.description || 'No description available'}</p>
                          <div className="meal-actions">
                            {!mealPlan[day][mealType].isUsed && (
                              <button 
                                className="meal-btn meal-btn-used"
                                onClick={() => handleMarkAsUsed(day, mealType)}
                              >
                                Mark Used
                              </button>
                            )}
                            <button 
                              className="meal-btn meal-btn-swap"
                              onClick={() => handleSwapRecipe(day, mealType, mealPlan[day][mealType].recipe)}
                            >
                              Swap
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="meal-card empty">
                          <div>
                            <h6>{mealType.charAt(0).toUpperCase() + mealType.slice(1)}</h6>
                            <p>{fridgeItems && fridgeItems.length > 0 ? 'Select a recipe' : 'Add fridge items first'}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Shopping List Section */}
        <div className="shopping-list-container">
          <div className="shopping-list-header">
            <h2>Shopping List</h2>
            <span className="shopping-list-count">{shoppingList.length} items</span>
          </div>
          
          {shoppingList.length === 0 ? (
            <div className="empty-shopping-list">
              <p>No items needed - add meals to your plan!</p>
            </div>
          ) : (
            <div className="shopping-list-content">
              <ul className="shopping-list-items">
                {shoppingList.map((item, index) => (
                  <li key={index} className="shopping-list-item">
                    <label className="shopping-item-label">
                      <input
                        type="checkbox"
                        checked={checkedItems[item.name] || false}
                        onChange={() => handleToggleItem(item.name)}
                        className="shopping-checkbox"
                      />
                      <span className={`shopping-item-text ${checkedItems[item.name] ? 'checked' : ''}`}>
                        {item.quantity} {item.unit} {item.name}
                        {item.recipeName && <span className="recipe-reference"> ({item.recipeName})</span>}
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MealPlanner;
