import React, { useState } from 'react';
import './HelpIcon.css';

const HelpIcon = () => {
  const [isOpen, setIsOpen] = useState(false);

  const tips = [
    "Plan meals before shopping to avoid overbuying",
    "Store food properly to extend freshness",
    "Use leftovers creatively in new recipes",
    "Check expiration dates regularly",
    "Freeze items before they go bad",
    "Organize your fridge with oldest items in front"
  ];

  const togglePopup = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="help-icon-container">
      <button 
        className="help-icon-button" 
        onClick={togglePopup}
        aria-label="Food waste reduction tips"
      >
        <svg 
          width="24" 
          height="24" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2"
        >
          <circle cx="12" cy="12" r="10"></circle>
          <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
          <line x1="12" y1="17" x2="12.01" y2="17"></line>
        </svg>
      </button>

      {isOpen && (
        <div className="help-popup">
          <div className="help-popup-header">
            <h3>Food Waste Reduction Tips</h3>
            <button 
              className="close-button" 
              onClick={togglePopup}
              aria-label="Close tips"
            >
              ×
            </button>
          </div>
          <div className="help-popup-content">
            <ul>
              {tips.map((tip, index) => (
                <li key={index}>{tip}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default HelpIcon;
