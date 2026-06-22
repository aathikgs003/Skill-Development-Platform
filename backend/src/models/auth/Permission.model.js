import mongoose from 'mongoose';
import { ENTITY_STATUS } from '../../constants/status.constant.js';
import { PERMISSION_ACTIONS } from '../../constants/permissions.constant.js';

const permissionSchema = new mongoose.Schema(
  {
    permissionName: { type: String, required: true, unique: true, trim: true, maxlength: 100 },
    permissionCode: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
      maxlength: 100,
    },
    module: { type: String, required: true, trim: true, maxlength: 50 },
    action: {
      type: String,
      enum: Object.values(PERMISSION_ACTIONS),
      required: true,
    },
    description: { type: String },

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

permissionSchema.index({ permissionCode: 1 }, { unique: true });
permissionSchema.index({ module: 1, action: 1 });

const Permission = mongoose.model('Permission', permissionSchema);
export default Permission;