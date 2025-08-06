export const initialFridgeItems = [
  {
    id: 1,
    name: 'Milk',
    quantity: 1,
    unit: 'liter',
    expiryDate: '2024-01-15',
    category: 'dairy',
    status: 'fresh'
  },
  {
    id: 2,
    name: 'Chicken Breast',
    quantity: 500,
    unit: 'g',
    expiryDate: '2024-01-10',
    category: 'meat',
    status: 'warning'
  },
  {
    id: 3,
    name: 'Apples',
    quantity: 6,
    unit: 'pieces',
    expiryDate: '2024-01-20',
    category: 'fruits',
    status: 'fresh'
  },
  {
    id: 4,
    name: 'Lettuce',
    quantity: 1,
    unit: 'head',
    expiryDate: '2024-01-08',
    category: 'vegetables',
    status: 'expired'
  },
  {
    id: 5,
    name: 'Cheese',
    quantity: 200,
    unit: 'g',
    expiryDate: '2024-01-25',
    category: 'dairy',
    status: 'fresh'
  }
];

export const categories = ['All', 'dairy', 'meat', 'fruits', 'vegetables', 'grains', 'condiments', 'beverages', 'snacks'];
