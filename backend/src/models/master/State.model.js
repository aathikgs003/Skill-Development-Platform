import mongoose from 'mongoose';
import { ENTITY_STATUS } from '../../constants/status.constant.js';

const stateSchema = new mongoose.Schema(
  {
    countryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Country',
      required: true,
    },
    stateName: { type: String, required: true, trim: true, maxlength: 100 },
    stateCode: { type: String, uppercase: true, trim: true, maxlength: 10 },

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

stateSchema.index({ countryId: 1, stateName: 1 }, { unique: true });
stateSchema.index({ stateCode: 1 });
stateSchema.index({ status: 1 });

const State = mongoose.model('State', stateSchema);
export default State;