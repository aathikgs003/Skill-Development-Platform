import asyncHandler from '../utils/asyncHandler.js';
import ApiError from '../utils/apiError.js';
import UserRole from '../models/auth/UserRole.model.js';
import Role from '../models/auth/Role.model.js';
import RolePermission from '../models/auth/RolePermission.model.js';
import UserPermission from '../models/auth/UserPermission.model.js';
import Permission from '../models/auth/Permission.model.js';

export const getUserRoles = async (userId) => {
  const userRoles = await UserRole.find({ userId, status: 'Active' }).populate('roleId');
  return userRoles.map((ur) => ur.roleId).filter(Boolean);
};

export const getUserPermissions = async (userId) => {
  const roles = await getUserRoles(userId);
  const roleIds = roles.map((r) => r._id);

  const rolePerms = await RolePermission.find({ roleId: { $in: roleIds } }).populate(
    'permissionId'
  );
  const rolePermCodes = rolePerms
    .map((rp) => rp.permissionId?.permissionCode)
    .filter(Boolean);

  const userPerms = await UserPermission.find({ userId }).populate('permissionId');
  const grantedCodes = userPerms
    .filter((up) => up.isGranted)
    .map((up) => up.permissionId?.permissionCode)
    .filter(Boolean);
  const deniedCodes = userPerms
    .filter((up) => !up.isGranted)
    .map((up) => up.permissionId?.permissionCode)
    .filter(Boolean);

  const merged = new Set([...rolePermCodes, ...grantedCodes]);
  deniedCodes.forEach((code) => merged.delete(code));

  return Array.from(merged);
};

export const checkRole = (allowedRoles = []) => {
  return asyncHandler(async (req, res, next) => {
    if (!req.user) throw ApiError.unauthorized('Authentication required');

    const roles = await getUserRoles(req.user._id);
    const roleCodes = roles.map((r) => r.roleCode);

    const hasRole = roleCodes.some((code) => allowedRoles.includes(code));
    if (!hasRole) {
      throw ApiError.forbidden('You do not have the required role to access this resource');
    }

    req.userRoles = roleCodes;
    next();
  });
};

export const checkPermission = (requiredPermissions = []) => {
  return asyncHandler(async (req, res, next) => {
    if (!req.user) throw ApiError.unauthorized('Authentication required');

    const permissions = await getUserPermissions(req.user._id);
    const hasPermission = requiredPermissions.some((p) => permissions.includes(p));

    if (!hasPermission) {
      throw ApiError.forbidden('You do not have permission to perform this action');
    }

    req.userPermissions = permissions;
    next();
  });
};

export const checkAnyRoleOrPermission = (roles = [], permissions = []) => {
  return asyncHandler(async (req, res, next) => {
    if (!req.user) throw ApiError.unauthorized('Authentication required');

    const userRoles = (await getUserRoles(req.user._id)).map((r) => r.roleCode);
    const userPerms = await getUserPermissions(req.user._id);

    const hasRole = userRoles.some((r) => roles.includes(r));
    const hasPerm = userPerms.some((p) => permissions.includes(p));

    if (!hasRole && !hasPerm) {
      throw ApiError.forbidden('Access denied');
    }
    next();
  });
};

export default {
  checkRole,
  checkPermission,
  checkAnyRoleOrPermission,
  getUserRoles,
  getUserPermissions,
};