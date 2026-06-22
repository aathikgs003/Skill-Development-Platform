import mongoose from 'mongoose';

const studentCollegeDetailSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
    },
    collegeName: { type: String, required: true, trim: true, maxlength: 250 },
    universityId: { type: mongoose.Schema.Types.ObjectId, ref: 'University' },
    degreeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Degree' },
    departmentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Department' },
    cgpa: { type: Number, min: 0, max: 10 },
    percentage: { type: Number, min: 0, max: 100 },
    currentSemester: { type: Number, min: 1 },
    totalSemesters: { type: Number, min: 1 },
    graduationYear: { type: Number },
    isCurrent: { type: Boolean, default: false },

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

studentCollegeDetailSchema.index({ studentId: 1 });
studentCollegeDetailSchema.index({ universityId: 1 });
studentCollegeDetailSchema.index({ degreeId: 1 });
studentCollegeDetailSchema.index({ departmentId: 1 });
studentCollegeDetailSchema.index({ graduationYear: 1 });
studentCollegeDetailSchema.index({ isCurrent: 1 });

const StudentCollegeDetail = mongoose.model(
  'StudentCollegeDetail',
  studentCollegeDetailSchema
);
export default StudentCollegeDetail;