import mongoose from 'mongoose';
import { ENTITY_STATUS } from '../../constants/status.constant.js';

const roleSchema = new mongoose.Schema(
  {
    roleName: { type: String, required: true, unique: true, trim: true, maxlength: 50 },
    roleCode: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
      maxlength: 30,
    },
    description: { type: String },
    roleLevel: { type: Number, default: 99 },
    isSystemRole: { type: Boolean, default: false },

    status: {
      type: String,
      enum: Object.values(ENTITY_STATUS),
      default: ENTITY_STATUS.ACTIVE,
    },

    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

roleSchema.index({ roleName: 1 }, { unique: true });
roleSchema.index({ roleCode: 1 }, { unique: true });
roleSchema.index({ roleLevel: 1 });

const Role = mongoose.model('Role', roleSchema);
export default Role;