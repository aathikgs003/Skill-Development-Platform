import mongoose from 'mongoose';
import { ENTITY_STATUS } from '../../constants/status.constant.js';

const languageSchema = new mongoose.Schema(
  {
    languageName: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      maxlength: 100,
    },
    languageCode: {
      type: String,
      unique: true,
      sparse: true,
      uppercase: true,
      trim: true,
      maxlength: 10,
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

languageSchema.index({ languageName: 1 }, { unique: true });
languageSchema.index({ languageCode: 1 }, { unique: true, sparse: true });
languageSchema.index({ status: 1 });

const Language = mongoose.model('Language', languageSchema);
export default Language;