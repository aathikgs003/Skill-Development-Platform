import moment from 'moment';

export const formatDate = (date, format = 'YYYY-MM-DD') => {
  if (!date) return null;
  return moment(date).format(format);
};

export const formatDateTime = (date, format = 'YYYY-MM-DD HH:mm:ss') => {
  if (!date) return null;
  return moment(date).format(format);
};

export const addDays = (date, days) => moment(date).add(days, 'days').toDate();

export const subtractDays = (date, days) => moment(date).subtract(days, 'days').toDate();

export const diffInDays = (date1, date2) => moment(date1).diff(moment(date2), 'days');

export const diffInMinutes = (date1, date2) => moment(date1).diff(moment(date2), 'minutes');

export const isPastDate = (date) => moment(date).isBefore(moment());

export const isFutureDate = (date) => moment(date).isAfter(moment());

export const getCurrentDayOfWeek = () => moment().format('dddd');

export const getDayOfWeek = (date) => moment(date).format('dddd');

export const calculateAge = (dob) => {
  if (!dob) return 0;
  return moment().diff(moment(dob), 'years');
};

export const getStartOfDay = (date) => moment(date).startOf('day').toDate();

export const getEndOfDay = (date) => moment(date).endOf('day').toDate();

export const getStartOfMonth = (date) => moment(date).startOf('month').toDate();

export const getEndOfMonth = (date) => moment(date).endOf('month').toDate();

export default {
  formatDate,
  formatDateTime,
  addDays,
  subtractDays,
  diffInDays,
  diffInMinutes,
  isPastDate,
  isFutureDate,
  getCurrentDayOfWeek,
  getDayOfWeek,
  calculateAge,
  getStartOfDay,
  getEndOfDay,
  getStartOfMonth,
  getEndOfMonth,
};