import mongoose from 'mongoose';
import { ENTITY_STATUS } from '../../constants/status.constant.js';

const skillSchema = new mongoose.Schema(
  {
    skillName: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      maxlength: 100,
    },
    categoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'SkillCategory',
      required: true,
    },
    description: { type: String },
    iconUrl: { type: String, maxlength: 500 },
    isTrending: { type: Boolean, default: false },
    displayOrder: { type: Number, default: 0 },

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

skillSchema.index({ skillName: 1 }, { unique: true });
skillSchema.index({ categoryId: 1 });
skillSchema.index({ isTrending: 1 });
skillSchema.index({ status: 1 });
// Text index for full-text search
skillSchema.index({ skillName: 'text', description: 'text' });

const Skill = mongoose.model('Skill', skillSchema);
export default Skill;