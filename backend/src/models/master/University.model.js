import mongoose from 'mongoose';
import { ENTITY_STATUS } from '../../constants/status.constant.js';
import { UNIVERSITY_TYPE } from '../../constants/enums.constant.js';

const universitySchema = new mongoose.Schema(
  {
    universityName: { type: String, required: true, trim: true, maxlength: 250 },
    universityCode: {
      type: String,
      unique: true,
      sparse: true,
      uppercase: true,
      trim: true,
      maxlength: 30,
    },
    stateId: { type: mongoose.Schema.Types.ObjectId, ref: 'State' },
    universityType: { type: String, enum: UNIVERSITY_TYPE },
    website: { type: String, maxlength: 500 },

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

universitySchema.index({ universityName: 1 });
universitySchema.index({ universityCode: 1 }, { unique: true, sparse: true });
universitySchema.index({ stateId: 1 });
universitySchema.index({ status: 1 });

const University = mongoose.model('University', universitySchema);
export default University;