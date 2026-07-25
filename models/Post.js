import mongoose from 'mongoose';

const postSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 200 },
  slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
  excerpt: { type: String, required: true, trim: true, maxlength: 500 },
  content: { type: String, required: true },
  coverImage: { type: String, trim: true, default: '' },
  tags: { type: [String], default: [] },
  category: { type: String, trim: true, default: 'Technology' },
  author: { type: String, trim: true, default: 'Smartvings Team' },
  published: { type: Boolean, default: false },
  featured: { type: Boolean, default: false },
  readTime: { type: Number, default: 5 },
}, { timestamps: true });

export default mongoose.models.Post || mongoose.model('Post', postSchema);
