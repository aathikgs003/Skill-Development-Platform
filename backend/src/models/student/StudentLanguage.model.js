import mongoose from 'mongoose';
import { LANGUAGE_PROFICIENCY } from '../../constants/enums.constant.js';

const studentLanguageSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
    },
    languageId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Language',
      required: true,
    },
    proficiency: {
      type: String,
      enum: LANGUAGE_PROFICIENCY,
      default: 'Basic',
    },
    canRead: { type: Boolean, default: false },
    canWrite: { type: Boolean, default: false },
    canSpeak: { type: Boolean, default: false },
  },
  { timestamps: true }
);

studentLanguageSchema.index({ studentId: 1, languageId: 1 }, { unique: true });
studentLanguageSchema.index({ studentId: 1 });
studentLanguageSchema.index({ languageId: 1 });

const StudentLanguage = mongoose.model('StudentLanguage', studentLanguageSchema);
export default StudentLanguage;