import React, { useState } from 'react';
import RecipeModal from './RecipeModal';
import '../../styles/components.css';

const RecipeCard = ({ recipe }) => {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className="recipe-card" onClick={() => setShowModal(true)}>
        <div className="recipe-header">
          <h3>{recipe.name}</h3>
          <span className={`difficulty ${recipe.difficulty.toLowerCase()}`}>
            {recipe.difficulty}
          </span>
        </div>
        
        <p className="recipe-description">{recipe.description}</p>
        
        <div className="recipe-meta">
          <span className="prep-time">⏱️ {recipe.prepTime} min</span>
          <span className="category">{recipe.category}</span>
        </div>
        
        <div className="ingredients-preview">
          <strong>Ingredients:</strong> {recipe.ingredients.slice(0, 3).join(', ')}
          {recipe.ingredients.length > 3 && '...'}
        </div>
      </div>

      <RecipeModal 
        recipe={recipe} 
        isOpen={showModal}
        onClose={() => setShowModal(false)} 
      />
    </>
  );
};

export default RecipeCard;
