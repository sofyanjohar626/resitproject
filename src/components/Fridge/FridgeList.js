import React, { useState, useEffect } from 'react';
import FridgeItem from './FridgeItem';
import FridgeForm from './FridgeForm';
import FridgeItemModal from './FridgeItemModal';
import ExpiryAlert from './ExpiryAlert';
import { initialFridgeItems } from '../../data/fridgeItems';
import { getDaysUntilExpiry } from '../../utils/dateHelpers';
import '../../styles/components.css';

const FridgeList = () => {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem('fridgeItems');
    return saved ? JSON.parse(saved) : initialFridgeItems;
  });
  
  const [showForm, setShowForm] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    localStorage.setItem('fridgeItems', JSON.stringify(items));
  }, [items]);

  const handleAddItem = (newItem) => {
    const itemWithId = {
      ...newItem,
      id: Math.max(...items.map(i => i.id), 0) + 1,
      status: 'fresh'
    };
    setItems([...items, itemWithId]);
    setShowForm(false);
  };

  const handleUpdateItem = (updatedItem) => {
    setItems(items.map(item => 
      item.id === updatedItem.id ? updatedItem : item
    ));
  };

  const handleDeleteItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  const handleItemClick = (item) => {
    setSelectedItem(item);
    setShowModal(true);
  };

  const handleModalClose = () => {
    setShowModal(false);
    setSelectedItem(null);
  };

  const getExpiredItems = () => {
    return items.filter(item => getDaysUntilExpiry(item.expiryDate) < 0);
  };

  const getWarningItems = () => {
    return items.filter(item => {
      const days = getDaysUntilExpiry(item.expiryDate);
      return days >= 0 && days <= 2;
    });
  };

  const filteredItems = items.filter(item => {
    if (filter === 'all') return true;
    if (filter === 'expired') return getDaysUntilExpiry(item.expiryDate) < 0;
    if (filter === 'warning') {
      const days = getDaysUntilExpiry(item.expiryDate);
      return days >= 0 && days <= 2;
    }
    if (filter === 'fresh') return getDaysUntilExpiry(item.expiryDate) > 2;
    return true;
  });

  return (
    <div className="fridge-list">
      <div className="fridge-header">
        <h2>Fridge Management</h2>
        <button className="add-btn" onClick={() => setShowForm(true)}>
          + Add Item
        </button>
      </div>

      <ExpiryAlert 
        expiredItems={getExpiredItems()}
        warningItems={getWarningItems()}
      />

      <div className="fridge-filters">
        <button 
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All ({items.length})
        </button>
        <button 
          className={`filter-btn ${filter === 'fresh' ? 'active' : ''}`}
          onClick={() => setFilter('fresh')}
        >
          Fresh
        </button>
        <button 
          className={`filter-btn ${filter === 'warning' ? 'active' : ''}`}
          onClick={() => setFilter('warning')}
        >
          Expiring Soon
        </button>
        <button 
          className={`filter-btn ${filter === 'expired' ? 'active' : ''}`}
          onClick={() => setFilter('expired')}
        >
          Expired
        </button>
      </div>

      <div className="fridge-grid">
        {filteredItems.map(item => (
          <FridgeItem
            key={item.id}
            item={item}
            onUpdate={handleUpdateItem}
            onDelete={handleDeleteItem}
            onClick={handleItemClick}
          />
        ))}
      </div>

      {showForm && (
        <FridgeForm
          onAddItem={handleAddItem}
          onClose={() => setShowForm(false)}
        />
      )}

      <FridgeItemModal
        item={selectedItem}
        isOpen={showModal}
        onClose={handleModalClose}
        onUpdate={handleUpdateItem}
      />
    </div>
  );
};

export default FridgeList;
