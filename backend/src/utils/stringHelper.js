export const capitalize = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

export const titleCase = (str) => {
  if (!str) return '';
  return str
    .split(' ')
    .map((word) => capitalize(word))
    .join(' ');
};

export const truncate = (str, length = 100, suffix = '...') => {
  if (!str) return '';
  if (str.length <= length) return str;
  return str.substring(0, length) + suffix;
};

export const maskEmail = (email) => {
  if (!email) return '';
  const [user, domain] = email.split('@');
  if (!user || !domain) return email;
  const maskedUser =
    user.length <= 2 ? user[0] + '*' : user[0] + '*'.repeat(user.length - 2) + user.slice(-1);
  return `${maskedUser}@${domain}`;
};

export const maskMobile = (mobile) => {
  if (!mobile) return '';
  const m = String(mobile);
  if (m.length < 4) return m;
  return m.slice(0, 2) + '*'.repeat(m.length - 4) + m.slice(-2);
};

export const removeExtraSpaces = (str) => {
  if (!str) return '';
  return str.replace(/\s+/g, ' ').trim();
};

export const generateRandomString = (length = 8) => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i += 1) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

export default {
  capitalize,
  titleCase,
  truncate,
  maskEmail,
  maskMobile,
  removeExtraSpaces,
  generateRandomString,
};