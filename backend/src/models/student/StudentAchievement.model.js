import mongoose from 'mongoose';
import { ACHIEVEMENT_TYPE } from '../../constants/enums.constant.js';

const studentAchievementSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
    },
    title: { type: String, required: true, trim: true, maxlength: 250 },
    description: { type: String },
    achievementType: { type: String, enum: ACHIEVEMENT_TYPE },
    issuingAuthority: { type: String, trim: true, maxlength: 250 },
    achievementDate: { type: Date },
    proofUrl: { type: String, maxlength: 500 },
    isVerified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

studentAchievementSchema.index({ studentId: 1 });
studentAchievementSchema.index({ achievementType: 1 });
studentAchievementSchema.index({ achievementDate: -1 });

const StudentAchievement = mongoose.model(
  'StudentAchievement',
  studentAchievementSchema
);
export default StudentAchievement;