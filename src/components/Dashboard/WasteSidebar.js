import React, { useState } from 'react';
import './WasteSidebar.css';

const WasteSidebar = ({ isOpen, toggleSidebar }) => {
  const wasteTips = [
    {
      id: 1,
      title: "Plan Meals First",
      tip: "Plan your meals for the week before shopping to avoid overbuying."
    },
    {
      id: 2,
      title: "Label Everything",
      tip: "Label leftovers with dates so you know when to use them."
    },
    {
      id: 3,
      title: "Freeze Before Spoil",
      tip: "Freeze fruits, vegetables, and meats before they go bad."
    },
    {
      id: 4,
      title: "Use FIFO Method",
      tip: "First In, First Out - use older items before newer ones."
    },
    {
      id: 5,
      title: "Store Properly",
      tip: "Learn proper storage techniques for different food types."
    },
    {
      id: 6,
      title: "Creative Leftovers",
      tip: "Transform leftovers into new meals instead of throwing them away."
    },
    {
      id: 7,
      title: "Portion Control",
      tip: "Serve smaller portions to reduce plate waste."
    },
    {
      id: 8,
      title: "Compost Scraps",
      tip: "Compost vegetable peels and other food scraps."
    }
  ];

  return (
    <>
      {/* Hamburger Menu for Mobile */}
      <button 
        className={`hamburger-menu ${!isOpen ? 'visible' : ''}`}
        onClick={toggleSidebar}
        aria-label="Toggle waste management tips"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* Sidebar */}
      <div className={`waste-sidebar ${isOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <h3>Waste Management Help</h3>
          <button 
            className="close-btn"
            onClick={toggleSidebar}
            aria-label="Close sidebar"
          >
            ×
          </button>
        </div>
        
        <div className="sidebar-content">
          <div className="tips-container">
            {wasteTips.map((tip) => (
              <div key={tip.id} className="tip-card">
                <h4>{tip.title}</h4>
                <p>{tip.tip}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="sidebar-overlay"
          onClick={toggleSidebar}
        />
      )}
    </>
  );
};

export default WasteSidebar;
