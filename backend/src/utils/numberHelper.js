export const formatCurrency = (amount, currency = 'INR') => {
  if (amount === null || amount === undefined) return '';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
};

export const formatNumber = (num, decimals = 2) => {
  if (num === null || num === undefined) return 0;
  return Number(num).toFixed(decimals);
};

export const roundTo = (num, decimals = 2) => {
  const factor = 10 ** decimals;
  return Math.round(num * factor) / factor;
};

export const getRandomInt = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

export const inRange = (num, min, max) => num >= min && num <= max;

export default {
  formatCurrency,
  formatNumber,
  roundTo,
  getRandomInt,
  inRange,
};