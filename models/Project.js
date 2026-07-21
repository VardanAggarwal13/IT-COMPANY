import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 100 },
  description: { type: String, required: true, trim: true, maxlength: 2000 },
  imageLink: { type: String, trim: true, default: '' },
  techStack: { type: [String], default: [] },
  liveLink: { type: String, trim: true, default: '' },
  githubLink: { type: String, trim: true, default: '' },
  category: { type: String, trim: true, default: 'Web App' },
  year: { type: String, default: () => new Date().getFullYear().toString() },
  featured: { type: Boolean, default: false },
  order: { type: Number, default: 0 },
}, { timestamps: true });

export default mongoose.models.Project || mongoose.model('Project', projectSchema);
