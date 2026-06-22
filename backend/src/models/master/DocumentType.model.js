import mongoose from 'mongoose';
import { ENTITY_STATUS } from '../../constants/status.constant.js';

const documentTypeSchema = new mongoose.Schema(
  {
    typeName: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      maxlength: 100,
    },
    allowedExtensions: { type: String, default: 'pdf,jpg,png', maxlength: 255 },
    maxFileSizeMb: { type: Number, default: 5 },
    description: { type: String },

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

documentTypeSchema.index({ typeName: 1 }, { unique: true });
documentTypeSchema.index({ status: 1 });

const DocumentType = mongoose.model('DocumentType', documentTypeSchema);
export default DocumentType;