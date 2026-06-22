import mongoose from 'mongoose';
import { PROFICIENCY_LEVEL } from '../../constants/enums.constant.js';

const studentSkillSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
    },
    skillId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Skill',
      required: true,
    },
    proficiencyLevel: {
      type: String,
      enum: PROFICIENCY_LEVEL,
      default: 'Beginner',
    },
    yearsOfExperience: { type: Number, default: 0, min: 0 },
    isCertified: { type: Boolean, default: false },
    lastUsedAt: { type: Date },
  },
  { timestamps: true }
);

studentSkillSchema.index({ studentId: 1, skillId: 1 }, { unique: true });
studentSkillSchema.index({ studentId: 1 });
studentSkillSchema.index({ skillId: 1 });
studentSkillSchema.index({ proficiencyLevel: 1 });

const StudentSkill = mongoose.model('StudentSkill', studentSkillSchema);
export default StudentSkill;