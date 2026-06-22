import mongoose from 'mongoose';
import { ENTITY_STATUS } from '../../constants/status.constant.js';

const countrySchema = new mongoose.Schema(
  {
    countryName: { type: String, required: true, trim: true, maxlength: 100 },
    countryCode: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
      maxlength: 5,
    },
    phoneCode: { type: String, trim: true, maxlength: 10 },
    currencyCode: { type: String, trim: true, maxlength: 5 },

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

countrySchema.index({ countryCode: 1 }, { unique: true });
countrySchema.index({ countryName: 1 });
countrySchema.index({ status: 1 });

const Country = mongoose.model('Country', countrySchema);
export default Country;