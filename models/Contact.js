import mongoose from 'mongoose';

const contactSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  email: {
    type: String, required: true, trim: true, lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Invalid email'],
  },
  subject: { type: String, trim: true, maxlength: 200, default: '' },
  phone: { type: String, trim: true, default: '' },
  company: { type: String, trim: true, default: '' },
  service: { type: String, trim: true, default: '' },
  budget: { type: String, trim: true, default: '' },
  companyVision: { type: String, trim: true, default: '' },
  timeline: { type: String, trim: true, default: '' },
  message: { type: String, required: true, trim: true, maxlength: 5000 },
  status: {
    type: String,
    enum: ['unread', 'read', 'replied', 'archived'],
    default: 'unread',
  },
  emailSent: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.models.Contact || mongoose.model('Contact', contactSchema);
