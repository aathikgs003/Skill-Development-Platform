import mongoose from 'mongoose';
import { ENTITY_STATUS } from '../../constants/status.constant.js';

const salaryRangeSchema = new mongoose.Schema(
  {
    rangeLabel: { type: String, required: true, trim: true, maxlength: 50 },
    minAmount: { type: Number, default: 0 },
    maxAmount: { type: Number, default: 0 },
    currency: { type: String, default: 'INR', maxlength: 5 },

    status: {
      type: String,
      enum: Object.values(ENTITY_STATUS),
      default: ENTITY_STATUS.ACTIVE,
    },
  },
  { timestamps: true }
);

salaryRangeSchema.index({ rangeLabel: 1 });
salaryRangeSchema.index({ status: 1 });

const SalaryRange = mongoose.model('SalaryRange', salaryRangeSchema);
export default SalaryRange;