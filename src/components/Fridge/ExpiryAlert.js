import React from 'react';
import { getDaysUntilExpiry } from '../../utils/dateHelpers';
import '../../styles/components.css';

const ExpiryAlert = ({ expiredItems, warningItems }) => {
  const totalAlerts = expiredItems.length + warningItems.length;

  if (totalAlerts === 0) {
    return (
      <div className="expiry-alert expiry-alert-success">
        <span>✅ All items are fresh!</span>
      </div>
    );
  }

  return (
    <div className="expiry-alerts">
      {expiredItems.length > 0 && (
        <div className="expiry-alert expiry-alert-danger">
          <span>⚠️ {expiredItems.length} item(s) have expired!</span>
          <ul>
            {expiredItems.map(item => (
              <li key={item.id}>{item.name} - expired {Math.abs(getDaysUntilExpiry(item.expiryDate))} days ago</li>
            ))}
          </ul>
        </div>
      )}
      
      {warningItems.length > 0 && (
        <div className="expiry-alert expiry-alert-warning">
          <span>⚠️ {warningItems.length} item(s) expire soon!</span>
          <ul>
            {warningItems.map(item => (
              <li key={item.id}>{item.name} - expires in {getDaysUntilExpiry(item.expiryDate)} days</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ExpiryAlert;
