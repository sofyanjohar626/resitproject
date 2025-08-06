import React from 'react';
import { calculateShoppingList } from '../../data/mealPlan';

const ShoppingList = ({ mealPlan, fridgeItems }) => {
  const shoppingList = calculateShoppingList(mealPlan, fridgeItems);

  const exportToPDF = () => {
    const printWindow = window.open('', '_blank');
    const content = `
      <html>
        <head>
          <title>Shopping List</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            h1 { color: #333; }
            .shopping-list { list-style: none; padding: 0; }
            .item { padding: 8px; border-bottom: 1px solid #eee; }
            .category { font-weight: bold; margin-top: 20px; }
          </style>
        </head>
        <body>
          <h1>Weekly Shopping List</h1>
          <ul class="shopping-list">
            ${shoppingList.map(item => `
              <li class="item">
                ${item.quantity} ${item.unit} ${item.name} 
                ${item.recipeName ? `(for ${item.recipeName})` : ''}
              </li>
            `).join('')}
          </ul>
        </body>
      </html>
    `;
    printWindow.document.write(content);
    printWindow.document.close();
    printWindow.print();
  };

  const groupedByCategory = shoppingList.reduce((acc, item) => {
    const category = item.category || 'other';
    if (!acc[category]) acc[category] = [];
    acc[category].push(item);
    return acc;
  }, {});

  return (
    <div className="shopping-list-container">
      <div className="shopping-list-header">
        <h3>Shopping List</h3>
        <button onClick={exportToPDF} className="btn-export">
          Export to PDF
        </button>
      </div>

      {shoppingList.length === 0 ? (
        <p className="empty-message">No items needed - you have everything!</p>
      ) : (
        <div className="shopping-list-categories">
          {Object.entries(groupedByCategory).map(([category, items]) => (
            <div key={category} className="category-section">
              <h4 className="category-title">{category}</h4>
              <ul className="category-items">
                {items.map((item, index) => (
                  <li key={index} className="shopping-item">
                    <span className="item-quantity">{item.quantity} {item.unit}</span>
                    <span className="item-name">{item.name}</span>
                    {item.recipeName && (
                      <span className="item-recipe">for {item.recipeName}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ShoppingList;
