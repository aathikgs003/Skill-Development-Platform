import mongoose from 'mongoose';
import { STUDENT_CURRENT_STATUS } from '../../constants/enums.constant.js';
import { generateRegistrationNumber } from '../../utils/codeGenerator.js';

const studentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    registrationNumber: {
      type: String,
      unique: true,
      trim: true,
      maxlength: 50,
    },
    currentStatus: {
      type: String,
      enum: STUDENT_CURRENT_STATUS,
    },
    profileCompletionPct: { type: Number, default: 0, min: 0, max: 100 },
    resumeUrl: { type: String, maxlength: 500 },
    aboutMe: { type: String },
    linkedinUrl: { type: String, maxlength: 500 },
    portfolioUrl: { type: String, maxlength: 500 },

    isProfileVerified: { type: Boolean, default: false },
    verifiedAt: { type: Date },
    verifiedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },

    status: {
      type: String,
      enum: ['Active', 'Inactive', 'Suspended', 'Blacklisted'],
      default: 'Active',
    },

    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

// Indexes
studentSchema.index({ userId: 1 }, { unique: true });
studentSchema.index({ registrationNumber: 1 }, { unique: true });
studentSchema.index({ currentStatus: 1 });
studentSchema.index({ status: 1 });
studentSchema.index({ createdAt: -1 });

// Auto-generate registration number before save
studentSchema.pre('save', function (next) {
  if (!this.registrationNumber) {
    this.registrationNumber = generateRegistrationNumber();
  }
  next();
});

const Student = mongoose.model('Student', studentSchema);
export default Student;