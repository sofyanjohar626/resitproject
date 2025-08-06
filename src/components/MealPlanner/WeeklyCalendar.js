import React, { useState } from 'react';
import { daysOfWeek, mealTypes } from '../../data/mealPlan';
import { getExpiryColor } from '../../utils/dateHelpers';

const WeeklyCalendar = ({ mealPlan, onSwapRecipe, onMarkUsed, fridgeItems }) => {
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedMeal, setSelectedMeal] = useState(null);

  const getIngredientStatus = (ingredient) => {
    const fridgeItem = fridgeItems.find(item =>
      item.name.toLowerCase().includes(ingredient.name.toLowerCase())
    );
    if (!fridgeItem) return 'missing';
    return getExpiryColor(fridgeItem.expiryDate);
  };

  const MealCard = ({ day, mealType, meal }) => {
    if (!meal) {
      return (
        <div className="meal-card empty">
          <h6>{mealType}</h6>
          <p>No recipe selected</p>
          <button onClick={() => onSwapRecipe(day, mealType, null)}>Add Recipe</button>
        </div>
      );
    }

    return (
      <div className={`meal-card ${meal.isUsed ? 'used' : ''}`}>
        <h6>{meal.recipe.name}</h6>
        <p className="prep-time">{meal.recipe.prepTime} mins</p>
        
        <div className="ingredients">
          {meal.recipe.ingredients.slice(0, 3).map((ing, idx) => (
            <span key={idx} className="ingredient-tag" style={{ color: getIngredientStatus(ing) }}>
              {ing.name}
            </span>
          ))}
          {meal.recipe.ingredients.length > 3 && (
            <span className="more-ingredients">+{meal.recipe.ingredients.length - 3} more</span>
          )}
        </div>

        <div className="meal-actions">
          {!meal.isUsed && (
            <button onClick={() => onMarkUsed(day, mealType)} className="btn-used">
              Mark Used
            </button>
          )}
          <button onClick={() => onSwapRecipe(day, mealType, meal.recipe)} className="btn-swap">
            Swap
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="weekly-calendar">
      <div className="calendar-header">
        <h3>Weekly Meal Plan</h3>
        <div className="calendar-legend">
          <span className="legend-item fresh">Fresh</span>
          <span className="legend-item warning">Expiring Soon</span>
          <span className="legend-item expired">Expired</span>
        </div>
      </div>

      <div className="calendar-grid">
        <div className="calendar-header-row">
          <div className="time-header"></div>
          {daysOfWeek.map(day => (
            <div key={day} className="day-header">
              <h4>{day}</h4>
            </div>
          ))}
        </div>

        {mealTypes.map(mealType => (
          <div key={mealType} className="meal-row">
            <div className="meal-type-header">
              <h5>{mealType.charAt(0).toUpperCase() + mealType.slice(1)}</h5>
            </div>
            {daysOfWeek.map(day => (
              <div key={`${day}-${mealType}`} className="meal-cell">
                <MealCard
                  day={day}
                  mealType={mealType}
                  meal={mealPlan[day]?.[mealType]}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeeklyCalendar;
