import mongoose from 'mongoose';
import { ENTITY_STATUS } from '../../constants/status.constant.js';

const courseCategorySchema = new mongoose.Schema(
  {
    categoryName: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      maxlength: 150,
    },
    parentCategoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'CourseCategory',
      default: null,
    },
    description: { type: String },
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

courseCategorySchema.index({ categoryName: 1 }, { unique: true });
courseCategorySchema.index({ parentCategoryId: 1 });
courseCategorySchema.index({ status: 1 });

const CourseCategory = mongoose.model('CourseCategory', courseCategorySchema);
export default CourseCategory;