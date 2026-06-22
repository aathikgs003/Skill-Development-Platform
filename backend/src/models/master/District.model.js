import mongoose from 'mongoose';
import { ENTITY_STATUS } from '../../constants/status.constant.js';

const districtSchema = new mongoose.Schema(
  {
    stateId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'State',
      required: true,
    },
    districtName: { type: String, required: true, trim: true, maxlength: 100 },
    districtCode: { type: String, trim: true, maxlength: 10 },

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

districtSchema.index({ stateId: 1, districtName: 1 }, { unique: true });
districtSchema.index({ status: 1 });

const District = mongoose.model('District', districtSchema);
export default District;