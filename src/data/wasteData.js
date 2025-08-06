// Sample waste tracking data
export const wasteData = [
  { date: '2025-08-01', wastedItems: 3, itemType: 'Vegetables', reason: 'Expired' },
  { date: '2025-08-02', wastedItems: 5, itemType: 'Fruits', reason: 'Overripe' },
  { date: '2025-08-03', wastedItems: 2, itemType: 'Dairy', reason: 'Expired' },
  { date: '2025-08-04', wastedItems: 4, itemType: 'Meat', reason: 'Freezer burn' },
  { date: '2025-08-05', wastedItems: 1, itemType: 'Bread', reason: 'Moldy' },
  { date: '2025-08-06', wastedItems: 6, itemType: 'Vegetables', reason: 'Forgotten' },
  { date: '2025-08-07', wastedItems: 3, itemType: 'Fruits', reason: 'Overripe' },
  { date: '2025-08-08', wastedItems: 2, itemType: 'Dairy', reason: 'Expired' },
  { date: '2025-08-09', wastedItems: 7, itemType: 'Vegetables', reason: 'Expired' },
  { date: '2025-08-10', wastedItems: 1, itemType: 'Leftovers', reason: 'Forgotten' },
  { date: '2025-08-11', wastedItems: 4, itemType: 'Fruits', reason: 'Overripe' },
  { date: '2025-08-12', wastedItems: 3, itemType: 'Dairy', reason: 'Expired' },
  { date: '2025-08-13', wastedItems: 2, itemType: 'Meat', reason: 'Freezer burn' },
  { date: '2025-08-14', wastedItems: 5, itemType: 'Vegetables', reason: 'Expired' },
];

// Function to generate additional sample data
export const generateSampleData = (days = 30) => {
  const data = [];
  const today = new Date();
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    
    data.push({
      date: date.toISOString().split('T')[0],
      wastedItems: Math.floor(Math.random() * 8) + 1,
      itemType: ['Vegetables', 'Fruits', 'Dairy', 'Meat', 'Bread'][Math.floor(Math.random() * 5)],
      reason: ['Expired', 'Overripe', 'Forgotten', 'Freezer burn', 'Moldy'][Math.floor(Math.random() * 5)]
    });
  }
  
  return data;
};
