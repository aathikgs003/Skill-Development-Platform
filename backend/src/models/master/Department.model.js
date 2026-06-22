import mongoose from 'mongoose';
import { ENTITY_STATUS } from '../../constants/status.constant.js';

const departmentSchema = new mongoose.Schema(
  {
    departmentName: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      maxlength: 150,
    },
    departmentCode: { type: String, trim: true, maxlength: 20 },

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

departmentSchema.index({ departmentName: 1 }, { unique: true });
departmentSchema.index({ departmentCode: 1 });
departmentSchema.index({ status: 1 });

const Department = mongoose.model('Department', departmentSchema);
export default Department;