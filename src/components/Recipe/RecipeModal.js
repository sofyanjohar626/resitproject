import React from 'react';
import '../../styles/components.css';

const RecipeModal = ({ recipe, isOpen, onClose }) => {
  if (!isOpen || !recipe) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>&times;</button>
        
        <h2 className="modal-title">{recipe.name}</h2>
        
        <div className="modal-body">
          <h3>Recipe Steps:</h3>
          <ol className="recipe-steps">
            {recipe.steps && recipe.steps.map((step, index) => (
              <li key={index} className="recipe-step">
                {step}
              </li>
            ))}
          </ol>
          
          <div className="recipe-info">
            <p><strong>Prep Time:</strong> {recipe.prepTime} minutes</p>
            <p><strong>Difficulty:</strong> {recipe.difficulty}</p>
            <p><strong>Category:</strong> {recipe.category}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeModal;
