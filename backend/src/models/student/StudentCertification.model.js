import mongoose from 'mongoose';

const studentCertificationSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
    },
    certificationName: { type: String, required: true, trim: true, maxlength: 250 },
    issuingOrganization: { type: String, trim: true, maxlength: 250 },
    credentialId: { type: String, trim: true, maxlength: 100 },
    credentialUrl: { type: String, maxlength: 500 },
    issueDate: { type: Date },
    expiryDate: { type: Date },
    certificateFileUrl: { type: String, maxlength: 500 },
    isVerified: { type: Boolean, default: false },

    status: {
      type: String,
      enum: ['Active', 'Expired', 'Revoked'],
      default: 'Active',
    },
  },
  { timestamps: true }
);

studentCertificationSchema.index({ studentId: 1 });
studentCertificationSchema.index({ certificationName: 1 });
studentCertificationSchema.index({ issueDate: -1 });

const StudentCertification = mongoose.model(
  'StudentCertification',
  studentCertificationSchema
);
export default StudentCertification;