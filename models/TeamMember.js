import mongoose from 'mongoose';

const teamMemberSchema = new mongoose.Schema({
  name:     { type: String, required: true, trim: true },
  role:     { type: String, required: true, trim: true },
  bio:      { type: String, trim: true, default: '' },
  initial:  { type: String, trim: true, maxlength: 2, default: '' },
  color:    { type: String, trim: true, default: 'from-primary to-accent' },
  skills:   { type: [String], default: [] },
  linkedin: { type: String, trim: true, default: '#' },
  order:    { type: Number, default: 0 },
  active:   { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.models.TeamMember || mongoose.model('TeamMember', teamMemberSchema);
