export const getDaysUntilExpiry = (expiryDate) => {
  const today = new Date();
  const expiry = new Date(expiryDate);
  const diffTime = expiry - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};

export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

export const isExpired = (expiryDate) => {
  return getDaysUntilExpiry(expiryDate) < 0;
};

export const isExpiringSoon = (expiryDate, days = 2) => {
  const daysUntil = getDaysUntilExpiry(expiryDate);
  return daysUntil >= 0 && daysUntil <= days;
};

export const getExpiryStatus = (expiryDate) => {
  const daysUntil = getDaysUntilExpiry(expiryDate);
  
  if (daysUntil < 0) return 'expired';
  if (daysUntil <= 2) return 'warning';
  return 'fresh';
};

export const getExpiryColor = (expiryDate) => {
  const status = getExpiryStatus(expiryDate);
  
  switch (status) {
    case 'expired':
      return '#dc3545'; // red
    case 'warning':
      return '#ffc107'; // yellow
    case 'fresh':
      return '#28a745'; // green
    default:
      return '#6c757d'; // gray
  }
};
