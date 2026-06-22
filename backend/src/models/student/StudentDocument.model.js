import mongoose from 'mongoose';

const studentDocumentSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
    },
    documentTypeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'DocumentType',
      required: true,
    },
    documentName: { type: String, required: true, trim: true, maxlength: 250 },
    fileUrl: { type: String, required: true, maxlength: 500 },
    fileSizeKb: { type: Number },
    fileExtension: { type: String, trim: true, maxlength: 10 },
    isPrimary: { type: Boolean, default: false },
    uploadedAt: { type: Date, default: Date.now },

    status: {
      type: String,
      enum: ['Active', 'Archived', 'Deleted'],
      default: 'Active',
    },
  },
  { timestamps: true }
);

studentDocumentSchema.index({ studentId: 1 });
studentDocumentSchema.index({ documentTypeId: 1 });
studentDocumentSchema.index({ isPrimary: 1 });
studentDocumentSchema.index({ status: 1 });

const StudentDocument = mongoose.model('StudentDocument', studentDocumentSchema);
export default StudentDocument;