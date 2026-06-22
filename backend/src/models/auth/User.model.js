import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import env from '../../config/env.js';
import { GENDER } from '../../constants/enums.constant.js';
import { ACCOUNT_STATUS } from '../../constants/status.constant.js';

const userSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, trim: true, maxlength: 100 },
    middleName: { type: String, trim: true, maxlength: 100 },
    lastName: { type: String, required: true, trim: true, maxlength: 100 },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
    },
    mobile: { type: String, required: true, unique: true, trim: true },
    alternateMobile: { type: String, trim: true },

    passwordHash: { type: String, required: true, select: false },
    profilePhotoUrl: { type: String, default: null },

    gender: {
      type: String,
      enum: GENDER,
    },
    dateOfBirth: { type: Date },

    countryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Country' },
    stateId: { type: mongoose.Schema.Types.ObjectId, ref: 'State' },
    districtId: { type: mongoose.Schema.Types.ObjectId, ref: 'District' },
    cityId: { type: mongoose.Schema.Types.ObjectId, ref: 'City' },
    pincode: { type: String, maxlength: 10 },
    address: { type: String },

    isEmailVerified: { type: Boolean, default: false },
    isMobileVerified: { type: Boolean, default: false },
    emailVerifiedAt: { type: Date },
    mobileVerifiedAt: { type: Date },

    lastLoginAt: { type: Date },
    lastLoginIp: { type: String },
    failedLoginAttempts: { type: Number, default: 0 },
    accountLockedUntil: { type: Date },
    passwordChangedAt: { type: Date },

    mfaEnabled: { type: Boolean, default: false },
    mfaSecret: { type: String, select: false },

    refreshToken: { type: String, select: false },
    fcmToken: { type: String },

    status: {
      type: String,
      enum: Object.values(ACCOUNT_STATUS),
      default: ACCOUNT_STATUS.ACTIVE,
    },

    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Indexes
userSchema.index({ email: 1 }, { unique: true });
userSchema.index({ mobile: 1 }, { unique: true });
userSchema.index({ status: 1 });
userSchema.index({ stateId: 1 });
userSchema.index({ cityId: 1 });
userSchema.index({ lastLoginAt: -1 });

// Virtual: Full Name
userSchema.virtual('fullName').get(function () {
  return [this.firstName, this.middleName, this.lastName].filter(Boolean).join(' ');
});

// Pre-save: hash password
userSchema.pre('save', async function (next) {
  if (!this.isModified('passwordHash')) return next();
  try {
    const salt = await bcrypt.genSalt(env.BCRYPT_SALT_ROUNDS);
    this.passwordHash = await bcrypt.hash(this.passwordHash, salt);
    this.passwordChangedAt = new Date();
    next();
  } catch (err) {
    next(err);
  }
});

// Method: compare password
userSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.passwordHash);
};

// Method: is account locked
userSchema.methods.isAccountLocked = function () {
  return this.accountLockedUntil && this.accountLockedUntil > new Date();
};

// Method: increment failed login attempts
userSchema.methods.incrementFailedAttempts = async function () {
  this.failedLoginAttempts = (this.failedLoginAttempts || 0) + 1;
  if (this.failedLoginAttempts >= 5) {
    this.accountLockedUntil = new Date(Date.now() + 30 * 60 * 1000); // lock 30 mins
  }
  await this.save();
};

// Method: reset failed attempts
userSchema.methods.resetFailedAttempts = async function () {
  this.failedLoginAttempts = 0;
  this.accountLockedUntil = null;
  await this.save();
};

const User = mongoose.model('User', userSchema);
export default User;