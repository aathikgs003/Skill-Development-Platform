export const getPagination = (query) => {
  const page = Math.max(parseInt(query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(parseInt(query.limit, 10) || 10, 1), 100);
  const skip = (page - 1) * limit;
  return { page, limit, skip };
};

export const buildPaginationMeta = (totalItems, page, limit) => {
  const totalPages = Math.ceil(totalItems / limit) || 1;
  return {
    page,
    limit,
    totalItems,
    totalPages,
    hasNextPage: page < totalPages,
    hasPrevPage: page > 1,
  };
};

export const getSort = (query, defaultSort = { createdAt: -1 }) => {
  if (!query.sortBy) return defaultSort;
  const sortOrder = query.sortOrder === 'asc' ? 1 : -1;
  return { [query.sortBy]: sortOrder };
};

export default {
  getPagination,
  buildPaginationMeta,
  getSort,
};