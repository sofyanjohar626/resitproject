import React, { useState } from 'react';
import { formatDate, getDaysUntilExpiry, getExpiryColor } from '../../utils/dateHelpers';
import '../../styles/components.css';

const FridgeItemModal = ({ item, isOpen, onClose, onUpdate }) => {
  const [newExpiryDate, setNewExpiryDate] = useState(item?.expiryDate || '');
  const [isEditing, setIsEditing] = useState(false);

  if (!isOpen || !item) return null;

  const daysUntilExpiry = getDaysUntilExpiry(item.expiryDate);
  const expiryColor = getExpiryColor(item.expiryDate);

  const getUsageTips = (category) => {
    const tips = {
      'dairy': [
        'Store at the back of the fridge where it\'s coldest',
        'Keep in original packaging until ready to use',
        'Check for sour smell or mold before use'
      ],
      'meat': [
        'Store on the bottom shelf to prevent cross-contamination',
        'Use within 1-2 days of purchase or freeze immediately',
        'Check for off odors or slimy texture'
      ],
      'vegetables': [
        'Store in crisper drawer with high humidity',
        'Remove from plastic bags to prevent moisture buildup',
        'Wash just before use, not before storing'
      ],
      'fruits': [
        'Store in crisper drawer with low humidity',
        'Keep separate from vegetables to prevent over-ripening',
        'Check daily for spoilage and remove affected items'
      ],
      'bread': [
        'Store in bread box or paper bag at room temperature',
        'Freeze extra portions to extend shelf life',
        'Check for mold or staleness before use'
      ],
      'leftovers': [
        'Store in airtight containers within 2 hours of cooking',
        'Label with date and contents',
        'Use within 3-4 days or freeze for longer storage'
      ]
    };
    
    return tips[category?.toLowerCase()] || [
      'Store in appropriate temperature zone',
      'Check expiration date regularly',
      'Use FIFO (First In, First Out) method'
    ];
  };

  const handleSave = () => {
    if (newExpiryDate && newExpiryDate !== item.expiryDate) {
      onUpdate({
        ...item,
        expiryDate: newExpiryDate
      });
    }
    setIsEditing(false);
    onClose();
  };

  const handleDateChange = (e) => {
    setNewExpiryDate(e.target.value);
  };

  const handleCancel = () => {
    setNewExpiryDate(item.expiryDate);
    setIsEditing(false);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={handleCancel}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={handleCancel}>&times;</button>
        
        <div className="modal-header">
          <h2 className="modal-title">{item.name}</h2>
          <span className="item-category-badge">{item.category}</span>
        </div>
        
        <div className="modal-body">
          <div className="item-details">
            <div className="detail-row">
              <strong>Quantity:</strong> {item.quantity}
            </div>
            <div className="detail-row">
              <strong>Category:</strong> {item.category}
            </div>
            <div className="detail-row">
              <strong>Status:</strong> 
              <span className={`status-badge ${item.status}`}>{item.status}</span>
            </div>
          </div>

          <div className="expiry-section">
            <h3>Expiry Information</h3>
            <div className="expiry-info">
              <p>
                <strong>Current Expiry Date:</strong> 
                <span style={{ color: expiryColor }}>{formatDate(item.expiryDate)}</span>
              </p>
              <p>
                <strong>Days until expiry:</strong> 
                <span style={{ color: expiryColor }}>
                  {daysUntilExpiry < 0 
                    ? `Expired ${Math.abs(daysUntilExpiry)} days ago`
                    : daysUntilExpiry === 0
                    ? 'Expires today'
                    : `${daysUntilExpiry} days remaining`
                  }
                </span>
              </p>
            </div>

            <div className="date-picker-section">
              <label htmlFor="expiry-date">Update Expiry Date:</label>
              <input
                type="date"
                id="expiry-date"
                value={newExpiryDate}
                onChange={handleDateChange}
                className="date-input"
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
          </div>

          <div className="usage-tips">
            <h3>Usage Tips</h3>
            <ul className="tips-list">
              {getUsageTips(item.category).map((tip, index) => (
                <li key={index} className="tip-item">
                  <span className="tip-icon">💡</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          <div className="storage-info">
            <h3>Storage Recommendations</h3>
            <p className="storage-note">
              Based on your {item.category} item, ensure proper storage to maximize freshness and minimize waste.
            </p>
          </div>
        </div>

        <div className="modal-actions">
          <button className="cancel-btn" onClick={handleCancel}>
            Cancel
          </button>
          <button className="save-btn" onClick={handleSave}>
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default FridgeItemModal;
