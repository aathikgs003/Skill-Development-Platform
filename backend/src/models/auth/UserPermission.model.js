import mongoose from 'mongoose';

const userPermissionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    permissionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Permission',
      required: true,
    },
    isGranted: { type: Boolean, default: true },
    grantedAt: { type: Date, default: Date.now },
    expiresAt: { type: Date },
    grantedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

userPermissionSchema.index({ userId: 1, permissionId: 1 }, { unique: true });
userPermissionSchema.index({ userId: 1 });
userPermissionSchema.index({ permissionId: 1 });

const UserPermission = mongoose.model('UserPermission', userPermissionSchema);
export default UserPermission;