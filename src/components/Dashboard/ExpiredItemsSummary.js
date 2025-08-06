import React from 'react';
import { isExpired, formatDate } from '../../utils/dateHelpers';

const ExpiredItemsSummary = ({ fridgeItems = [] }) => {
  // Filter expired items
  const expiredItems = fridgeItems.filter(item => isExpired(item.expiryDate));

  // Prevention tips based on category
  const getPreventionTip = (category, itemName) => {
    const tips = {
      dairy: [
        'Store in the coldest part of the fridge (back of bottom shelf)',
        'Check expiration dates weekly and plan meals accordingly',
        'Freeze cheese and milk if not using soon - they freeze well',
        'Buy smaller quantities more frequently'
      ],
      meat: [
        'Freeze immediately if not using within 2 days',
        'Portion and freeze in meal-sized packages',
        'Use a vacuum sealer to extend freezer life',
        'Plan meat-focused meals early in the week'
      ],
      fruits: [
        'Store fruits separately - some release ethylene gas that speeds ripening',
        'Freeze ripe fruits for smoothies or baking',
        'Wash berries just before eating to prevent mold',
        'Store apples in the fridge to last 10x longer'
      ],
      vegetables: [
        'Store leafy greens with paper towels to absorb moisture',
        'Freeze vegetables for soups and stir-fries',
        'Keep root vegetables in a cool, dark place',
        'Prep vegetables immediately after shopping for easy use'
      ],
      grains: [
        'Store in airtight containers to prevent staleness',
        'Freeze bread and thaw slices as needed',
        'Keep rice and pasta in cool, dry places',
        'Use older grains first - first in, first out'
      ],
      condiments: [
        'Check expiration dates during fridge clean-outs',
        'Store opened condiments in the fridge door',
        'Buy smaller bottles for items you use less frequently',
        'Label homemade condiments with preparation date'
      ],
      beverages: [
        'Store opened juices tightly sealed and refrigerated',
        'Freeze coffee in ice cube trays for iced coffee',
        'Keep milk alternatives refrigerated and shake before use',
        'Check carbonated drinks for fizz before expiration'
      ],
      snacks: [
        'Store in airtight containers to maintain freshness',
        'Portion snacks into smaller bags to prevent over-opening',
        'Keep nuts in the freezer to prevent rancidity',
        'Check expiration dates on packaged snacks monthly'
      ]
    };

    const categoryTips = tips[category] || tips['general'];
    return categoryTips[Math.floor(Math.random() * categoryTips.length)];
  };

  if (expiredItems.length === 0) {
    return (
      <div className="expired-summary-empty">
        <div className="empty-state">
          <div className="empty-icon">🎉</div>
          <h3>No Expired Items!</h3>
          <p>Great job keeping your fridge organized. Keep up the good work!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="expired-items-summary">
      <div className="summary-header">
        <h2>Expired Items Summary</h2>
        <p className="summary-count">
          {expiredItems.length} item{expiredItems.length !== 1 ? 's' : ''} expired
        </p>
      </div>

      <div className="expired-items-grid">
        {expiredItems.map((item) => (
          <div key={item.id} className="expired-item-card">
            <div className="item-header">
              <h3 className="item-name">{item.name}</h3>
              <span className={`category-badge ${item.category}`}>
                {item.category}
              </span>
            </div>
            
            <div className="item-details">
              <div className="detail-row">
                <span className="label">Quantity:</span>
                <span className="value">{item.quantity} {item.unit}</span>
              </div>
              <div className="detail-row">
                <span className="label">Expired:</span>
                <span className="value expired-date">{formatDate(item.expiryDate)}</span>
              </div>
            </div>

            <div className="prevention-tip">
              <div className="tip-header">
                <span className="tip-icon">💡</span>
                <span className="tip-title">Prevention Tip</span>
              </div>
              <p className="tip-text">
                {getPreventionTip(item.category, item.name)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExpiredItemsSummary;
