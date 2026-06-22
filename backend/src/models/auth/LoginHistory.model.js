import mongoose from 'mongoose';
import { DEVICE_TYPE, LOGIN_STATUS } from '../../constants/enums.constant.js';

const loginHistorySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    loginAt: { type: Date, default: Date.now },
    logoutAt: { type: Date },
    ipAddress: { type: String },
    userAgent: { type: String },
    deviceType: { type: String, enum: DEVICE_TYPE },
    deviceInfo: { type: String },
    locationInfo: { type: String },
    sessionToken: { type: String },
    loginStatus: { type: String, enum: LOGIN_STATUS, default: 'Success' },
    failureReason: { type: String },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

loginHistorySchema.index({ userId: 1, loginAt: -1 });
loginHistorySchema.index({ loginStatus: 1 });
loginHistorySchema.index({ ipAddress: 1 });

const LoginHistory = mongoose.model('LoginHistory', loginHistorySchema);
export default LoginHistory;