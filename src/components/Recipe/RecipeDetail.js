import React from 'react';
import { recipes as initialRecipes } from '../../data/recipes';
import '../../styles/components.css';

const RecipeDetail = ({ recipe }) => {
  return (
    <div className="recipe-detail">
      <div className="recipe-detail-header">
        <h2>{recipe.name}</h2>
        <p>{recipe.description}</p>
      </div>
      
      <div className="recipe-detail-content">
        <div className="recipe-detail-section">
          <h3>Ingredients</h3>
          <ul>
            {recipe.ingredients.map((ingredient, index) => (
              <li key={index}>{ingredient}</li>
            ))}
          </ul>
        </div>
        
        <div className="recipe-detail-section">
          <h3>Steps</h3>
          <ol>
            {recipe.steps.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </div>
        
        <div className="recipe-detail-section">
          <h3>Prep Time</h3>
          <p>{recipe.prepTime} minutes</p>
        </div>
        
        <div className="recipe-detail-section">
          <h3>Difficulty</h3>
          <p>{recipe.difficulty}</p>
        </div>
        
        <div className="recipe-detail-section">
          <h3>Category</h3>
          <p>{recipe.category}</p>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;
