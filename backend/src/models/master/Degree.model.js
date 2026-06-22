import mongoose from 'mongoose';
import { ENTITY_STATUS } from '../../constants/status.constant.js';

const degreeSchema = new mongoose.Schema(
  {
    degreeName: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      maxlength: 150,
    },
    degreeShortName: { type: String, trim: true, maxlength: 20 },
    educationTypeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'EducationType',
    },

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

degreeSchema.index({ degreeName: 1 }, { unique: true });
degreeSchema.index({ educationTypeId: 1 });
degreeSchema.index({ status: 1 });

const Degree = mongoose.model('Degree', degreeSchema);
export default Degree;