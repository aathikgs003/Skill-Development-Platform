import mongoose from 'mongoose';

const studentUnemployedDetailSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
      unique: true,
    },
    highestQualificationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'EducationType',
    },
    highestDegreeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Degree' },
    preferredRole: { type: String, trim: true, maxlength: 200 },
    preferredIndustry: { type: String, trim: true, maxlength: 200 },
    willingToRelocate: { type: Boolean, default: false },
    preferredLocation: { type: String, trim: true, maxlength: 200 },
    jobSearchStatus: {
      type: String,
      enum: ['Actively Looking', 'Casually Looking', 'Not Looking'],
    },

    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

studentUnemployedDetailSchema.index({ studentId: 1 }, { unique: true });
studentUnemployedDetailSchema.index({ highestQualificationId: 1 });

const StudentUnemployedDetail = mongoose.model(
  'StudentUnemployedDetail',
  studentUnemployedDetailSchema
);
export default StudentUnemployedDetail;