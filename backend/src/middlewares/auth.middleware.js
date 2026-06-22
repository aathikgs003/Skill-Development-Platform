import { verifyAccessToken } from '../utils/jwt.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiError from '../utils/apiError.js';
import User from '../models/auth/User.model.js';
import { ACCOUNT_STATUS } from '../constants/status.constant.js';

const authMiddleware = asyncHandler(async (req, res, next) => {
  let token = null;

  if (req.cookies?.accessToken) {
    token = req.cookies.accessToken;
  } else if (req.headers.authorization?.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    throw ApiError.unauthorized('Access token missing');
  }

  const decoded = verifyAccessToken(token);

  const user = await User.findById(decoded.userId).select('-passwordHash -refreshToken -mfaSecret');
  if (!user) {
    throw ApiError.unauthorized('User not found');
  }

  if (user.status !== ACCOUNT_STATUS.ACTIVE) {
    throw ApiError.forbidden('Account is not active');
  }

  req.user = user;
  req.userId = user._id;
  next();
});

export default authMiddleware;