import mongoose from 'mongoose';
import { ENTITY_STATUS } from '../../constants/status.constant.js';

const educationTypeSchema = new mongoose.Schema(
  {
    educationName: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      maxlength: 100,
    },
    educationLevel: { type: Number, required: true },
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

educationTypeSchema.index({ educationName: 1 }, { unique: true });
educationTypeSchema.index({ educationLevel: 1 });
educationTypeSchema.index({ status: 1 });

const EducationType = mongoose.model('EducationType', educationTypeSchema);
export default EducationType;