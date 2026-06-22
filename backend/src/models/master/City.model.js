import mongoose from 'mongoose';
import { ENTITY_STATUS } from '../../constants/status.constant.js';

const citySchema = new mongoose.Schema(
  {
    districtId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'District',
      required: true,
    },
    cityName: { type: String, required: true, trim: true, maxlength: 100 },
    cityCode: { type: String, trim: true, maxlength: 10 },
    pincode: { type: String, trim: true, maxlength: 10 },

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

citySchema.index({ districtId: 1, cityName: 1 }, { unique: true });
citySchema.index({ pincode: 1 });
citySchema.index({ status: 1 });

const City = mongoose.model('City', citySchema);
export default City;