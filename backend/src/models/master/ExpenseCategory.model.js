import mongoose from 'mongoose';
import { ENTITY_STATUS } from '../../constants/status.constant.js';

const expenseCategorySchema = new mongoose.Schema(
  {
    categoryName: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      maxlength: 100,
    },
    categoryCode: {
      type: String,
      unique: true,
      sparse: true,
      uppercase: true,
      trim: true,
      maxlength: 30,
    },
    description: { type: String },
    displayOrder: { type: Number, default: 0 },

    status: {
      type: String,
      enum: Object.values(ENTITY_STATUS),
      default: ENTITY_STATUS.ACTIVE,
    },
  },
  { timestamps: true }
);

expenseCategorySchema.index({ categoryName: 1 }, { unique: true });
expenseCategorySchema.index({ categoryCode: 1 }, { unique: true, sparse: true });
expenseCategorySchema.index({ status: 1 });

const ExpenseCategory = mongoose.model('ExpenseCategory', expenseCategorySchema);
export default ExpenseCategory;