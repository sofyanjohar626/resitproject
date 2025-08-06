import React, { useState } from 'react';
import { categories } from '../../data/recipes';
import '../../styles/components.css';

const RecipeForm = ({ onAddRecipe, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    ingredients: '',
    steps: '',
    prepTime: 15,
    difficulty: 'Easy',
    category: 'Dinner'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newRecipe = {
      ...formData,
      ingredients: formData.ingredients.split('\n').filter(i => i.trim()),
      steps: formData.steps.split('\n').filter(s => s.trim()),
      prepTime: parseInt(formData.prepTime)
    };
    
    onAddRecipe(newRecipe);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Add New Recipe</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        
        <form onSubmit={handleSubmit} className="recipe-form">
          <div className="form-group">
            <label>Recipe Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Ingredients (one per line)</label>
            <textarea
              name="ingredients"
              value={formData.ingredients}
              onChange={handleChange}
              placeholder="e.g., 2 eggs&#10;1 cup flour&#10;1 tsp salt"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Steps (one per line)</label>
            <textarea
              name="steps"
              value={formData.steps}
              onChange={handleChange}
              placeholder="e.g., Preheat oven&#10;Mix ingredients&#10;Bake for 20 minutes"
              required
            />
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>Prep Time (minutes)</label>
              <input
                type="number"
                name="prepTime"
                value={formData.prepTime}
                onChange={handleChange}
                min="1"
                max="120"
                required
              />
            </div>
            
            <div className="form-group">
              <label>Difficulty</label>
              <select
                name="difficulty"
                value={formData.difficulty}
                onChange={handleChange}
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
            
            <div className="form-group">
              <label>Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                {categories.filter(cat => cat !== 'All').map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="form-actions">
            <button type="submit" className="submit-btn">Add Recipe</button>
            <button type="button" className="cancel-btn" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RecipeForm;
