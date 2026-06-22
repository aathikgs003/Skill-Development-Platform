import mongoose from 'mongoose';

const studentSchoolDetailSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
    },
    schoolName: { type: String, required: true, trim: true, maxlength: 250 },
    boardId: { type: mongoose.Schema.Types.ObjectId, ref: 'Board' },
    standard: { type: String, trim: true, maxlength: 20 },
    percentage: { type: Number, min: 0, max: 100 },
    yearOfPassing: { type: Number },
    mediumOfInstruction: { type: String, trim: true, maxlength: 50 },
    schoolStateId: { type: mongoose.Schema.Types.ObjectId, ref: 'State' },
    schoolDistrictId: { type: mongoose.Schema.Types.ObjectId, ref: 'District' },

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

studentSchoolDetailSchema.index({ studentId: 1 });
studentSchoolDetailSchema.index({ boardId: 1 });
studentSchoolDetailSchema.index({ status: 1 });

const StudentSchoolDetail = mongoose.model(
  'StudentSchoolDetail',
  studentSchoolDetailSchema
);
export default StudentSchoolDetail;