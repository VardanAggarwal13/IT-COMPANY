import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 100 },
  description: { type: String, required: true, trim: true, maxlength: 1000 },
  icon: { type: String, trim: true, default: 'Code2' },
  color: { type: String, trim: true, default: 'primary' },
  imageUrl: { type: String, trim: true, default: '' },
  features: { type: [String], default: [] },
  category: { type: String, trim: true, default: 'Development' },
  technologies: { type: [String], default: [] },
  featured: { type: Boolean, default: true },
  order: { type: Number, default: 0 },
}, { timestamps: true });

export default mongoose.models.Service || mongoose.model('Service', serviceSchema);
