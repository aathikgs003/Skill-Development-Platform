import mongoose from 'mongoose';
import { ENTITY_STATUS } from '../../constants/status.constant.js';

const skillCategorySchema = new mongoose.Schema(
  {
    categoryName: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      maxlength: 100,
    },
    description: { type: String },
    parentCategoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'SkillCategory',
      default: null,
    },
    iconUrl: { type: String, maxlength: 500 },
    displayOrder: { type: Number, default: 0 },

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

skillCategorySchema.index({ categoryName: 1 }, { unique: true });
skillCategorySchema.index({ parentCategoryId: 1 });
skillCategorySchema.index({ status: 1 });

const SkillCategory = mongoose.model('SkillCategory', skillCategorySchema);
export default SkillCategory;