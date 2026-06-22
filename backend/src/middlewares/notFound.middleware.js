import ApiError from '../utils/apiError.js';

const notFoundHandler = (req, res, next) => {
  next(new ApiError(404, `Route not found - ${req.originalUrl}`));
};

export default notFoundHandler;