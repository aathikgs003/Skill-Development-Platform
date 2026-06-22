export const MESSAGES = {
  // Auth
  REGISTER_SUCCESS: 'User registered successfully',
  LOGIN_SUCCESS: 'Login successful',
  LOGOUT_SUCCESS: 'Logout successful',
  PASSWORD_CHANGED: 'Password changed successfully',
  PASSWORD_RESET_LINK_SENT: 'Password reset link sent to your email',
  PASSWORD_RESET_SUCCESS: 'Password reset successfully',

  INVALID_CREDENTIALS: 'Invalid email or password',
  ACCOUNT_LOCKED: 'Your account is locked. Please try again later.',
  ACCOUNT_INACTIVE: 'Your account is not active',
  EMAIL_NOT_VERIFIED: 'Please verify your email first',
  MOBILE_NOT_VERIFIED: 'Please verify your mobile first',

  // Token
  TOKEN_MISSING: 'Access token is missing',
  TOKEN_INVALID: 'Invalid access token',
  TOKEN_EXPIRED: 'Access token expired',
  REFRESH_TOKEN_INVALID: 'Invalid refresh token',

  // Authorization
  UNAUTHORIZED: 'You are not authorized',
  FORBIDDEN: 'You do not have permission to perform this action',

  // CRUD
  CREATED: 'Created successfully',
  FETCHED: 'Fetched successfully',
  UPDATED: 'Updated successfully',
  DELETED: 'Deleted successfully',
  NOT_FOUND: 'Resource not found',
  ALREADY_EXISTS: 'Resource already exists',

  // Validation
  VALIDATION_ERROR: 'Validation error',
  REQUIRED_FIELD_MISSING: 'Required field is missing',

  // Generic
  SOMETHING_WENT_WRONG: 'Something went wrong. Please try again.',
  SUCCESS: 'Success',
  FAILED: 'Failed',
};

export default MESSAGES;