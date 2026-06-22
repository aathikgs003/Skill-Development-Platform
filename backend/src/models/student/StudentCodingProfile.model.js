import mongoose from 'mongoose';
import { CODING_PLATFORM } from '../../constants/enums.constant.js';

const studentCodingProfileSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
    },
    platform: { type: String, enum: CODING_PLATFORM, required: true },
    profileUrl: { type: String, required: true, maxlength: 500 },
    username: { type: String, trim: true, maxlength: 100 },
    rating: { type: String, trim: true, maxlength: 50 },
    problemsSolved: { type: Number, min: 0 },
    rankInfo: { type: String, trim: true, maxlength: 100 },
    isVerified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

studentCodingProfileSchema.index({ studentId: 1, platform: 1 }, { unique: true });
studentCodingProfileSchema.index({ studentId: 1 });
studentCodingProfileSchema.index({ platform: 1 });

const StudentCodingProfile = mongoose.model(
  'StudentCodingProfile',
  studentCodingProfileSchema
);
export default StudentCodingProfile;