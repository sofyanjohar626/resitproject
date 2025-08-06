import React from 'react';
import { getDaysUntilExpiry, formatDate, getExpiryColor } from '../../utils/dateHelpers';
import '../../styles/components.css';

const FridgeItem = ({ item, onUpdate, onDelete, onClick }) => {
  const daysUntilExpiry = getDaysUntilExpiry(item.expiryDate);
  const expiryColor = getExpiryColor(item.expiryDate);

  const handleStatusChange = (newStatus) => {
    onUpdate({ ...item, status: newStatus });
  };

  const handleDeleteClick = (e) => {
    e.stopPropagation();
    onDelete(item.id);
  };

  const handleStatusClick = (e, newStatus) => {
    e.stopPropagation();
    handleStatusChange(newStatus);
  };

  return (
    <div 
      className="fridge-item" 
      style={{ borderLeftColor: expiryColor }}
      onClick={() => onClick(item)}
    >
      <div className="fridge-item-header">
        <h3>{item.name}</h3>
        <button className="delete-btn" onClick={handleDeleteClick}>×</button>
      </div>
      
      <p className="fridge-item-quantity">{item.quantity}</p>
      <p className="fridge-item-category">{item.category}</p>
      
      <div className="fridge-item-expiry">
        <span style={{ color: expiryColor }}>
          {daysUntilExpiry < 0 
            ? `Expired ${Math.abs(daysUntilExpiry)} days ago`
            : daysUntilExpiry === 0
            ? 'Expires today'
            : daysUntilExpiry === 1
            ? 'Expires tomorrow'
            : `Expires in ${daysUntilExpiry} days`
          }
        </span>
        <small>{formatDate(item.expiryDate)}</small>
      </div>

      <div className="fridge-item-actions">
        <button 
          className={`status-btn ${item.status === 'used' ? 'used' : ''}`}
          onClick={(e) => handleStatusClick(e, 'used')}
          disabled={item.status === 'used'}
        >
          ✓ Used
        </button>
        <button 
          className={`status-btn ${item.status === 'wasted' ? 'wasted' : ''}`}
          onClick={(e) => handleStatusClick(e, 'wasted')}
          disabled={item.status === 'wasted'}
        >
          ✗ Wasted
        </button>
      </div>
    </div>
  );
};

export default FridgeItem;
