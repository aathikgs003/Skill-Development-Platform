import mongoose from 'mongoose';
import { ENTITY_STATUS } from '../../constants/status.constant.js';

const boardSchema = new mongoose.Schema(
  {
    boardName: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      maxlength: 150,
    },
    boardCode: {
      type: String,
      unique: true,
      sparse: true,
      uppercase: true,
      trim: true,
      maxlength: 20,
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

boardSchema.index({ boardName: 1 }, { unique: true });
boardSchema.index({ boardCode: 1 }, { unique: true, sparse: true });
boardSchema.index({ status: 1 });

const Board = mongoose.model('Board', boardSchema);
export default Board;