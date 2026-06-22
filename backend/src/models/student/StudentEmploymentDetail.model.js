import mongoose from 'mongoose';
import { EMPLOYMENT_TYPE } from '../../constants/enums.constant.js';

const studentEmploymentDetailSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
    },
    companyName: { type: String, required: true, trim: true, maxlength: 250 },
    designation: { type: String, trim: true, maxlength: 150 },
    experienceYears: { type: Number, min: 0 },
    salaryRangeId: { type: mongoose.Schema.Types.ObjectId, ref: 'SalaryRange' },
    employmentType: { type: String, enum: EMPLOYMENT_TYPE },
    industry: { type: String, trim: true, maxlength: 150 },
    startDate: { type: Date },
    endDate: { type: Date },
    isCurrent: { type: Boolean, default: false },
    description: { type: String },

    status: {
      type: String,
      enum: ['Active', 'Inactive'],
      default: 'Active',
    },

    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

studentEmploymentDetailSchema.index({ studentId: 1 });
studentEmploymentDetailSchema.index({ isCurrent: 1 });
studentEmploymentDetailSchema.index({ companyName: 1 });

const StudentEmploymentDetail = mongoose.model(
  'StudentEmploymentDetail',
  studentEmploymentDetailSchema
);
export default StudentEmploymentDetail;