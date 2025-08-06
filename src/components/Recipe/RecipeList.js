import React, { useState, useEffect } from 'react';
import RecipeCard from './RecipeCard';
import RecipeSearch from './RecipeSearch';
import RecipeForm from './RecipeForm';
import { recipes as initialRecipes } from '../../data/recipes';
import '../../styles/components.css';

const RecipeList = () => {
  const [recipes, setRecipes] = useState(initialRecipes);
  const [filteredRecipes, setFilteredRecipes] = useState(initialRecipes);
  const [showForm, setShowForm] = useState(false);

  const handleSearch = (searchTerm, category) => {
    let filtered = recipes;

    if (searchTerm) {
      filtered = filtered.filter(recipe =>
        recipe.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        recipe.ingredients.some(ing => ing.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    if (category && category !== 'all') {
      filtered = filtered.filter(recipe => recipe.category === category);
    }

    setFilteredRecipes(filtered);
  };

  const handleAddRecipe = (newRecipe) => {
    const recipeWithId = {
      ...newRecipe,
      id: Math.max(...recipes.map(r => r.id), 0) + 1,
      createdAt: new Date().toISOString()
    };
    setRecipes([...recipes, recipeWithId]);
    setFilteredRecipes([...recipes, recipeWithId]);
    setShowForm(false);
  };

  const handleDeleteRecipe = (id) => {
    const updatedRecipes = recipes.filter(recipe => recipe.id !== id);
    setRecipes(updatedRecipes);
    setFilteredRecipes(updatedRecipes);
  };

  return (
    <div className="recipe-list">
      <div className="recipe-header">
        <h2>Recipe Collection</h2>
        <button className="add-btn" onClick={() => setShowForm(true)}>
          + Add Recipe
        </button>
      </div>

      <RecipeSearch onSearch={handleSearch} />

      <div className="recipe-grid">
        {filteredRecipes.map(recipe => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            onDelete={handleDeleteRecipe}
          />
        ))}
      </div>

      {showForm && (
        <RecipeForm
          onAddRecipe={handleAddRecipe}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
};

export default RecipeList;
