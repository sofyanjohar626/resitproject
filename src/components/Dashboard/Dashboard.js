import React, { useState, useEffect } from 'react';
import RecipeList from '../Recipe/RecipeList';
import FridgeList from '../Fridge/FridgeList';
import WasteTracker from './WasteTracker';
import MealPlanner from './MealPlanner';
import Navigation from './Navigation';
import { wasteData } from '../../data/wasteData';
import { initialFridgeItems } from '../../data/fridgeItems';
import '../../styles/components.css';
import './Navigation.css';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('recipes');
  const [fridgeItems, setFridgeItems] = useState(() => {
    const saved = localStorage.getItem('fridgeItems');
    return saved ? JSON.parse(saved) : initialFridgeItems;
  });

  useEffect(() => {
    const handleStorageChange = () => {
      const saved = localStorage.getItem('fridgeItems');
      setFridgeItems(saved ? JSON.parse(saved) : initialFridgeItems);
    };

    window.addEventListener('storage', handleStorageChange);
    
    // Also check for changes periodically since storage events don't fire on same tab
    const interval = setInterval(handleStorageChange, 1000);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  const handleFridgeUpdate = (newItems) => {
    setFridgeItems(newItems);
  };

  return (
    <div className="dashboard">
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <div className="dashboard-content">
        {activeTab === 'recipes' && <RecipeList />}
        {activeTab === 'fridge' && <FridgeList onUpdate={handleFridgeUpdate} />}
        {activeTab === 'waste' && <WasteTracker data={wasteData} />}
        {activeTab === 'mealplanner' && <MealPlanner fridgeItems={fridgeItems} onUpdate={handleFridgeUpdate} />}
      </div>
    </div>
  );
};

export default Dashboard;
