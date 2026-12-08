const mongoose = require('mongoose');
const educationResourceSchema = new mongoose.Schema({
  type: { type: String, required: true, enum: ['guide','video','flashcard','myth','faq','tip','glossary'], index: true },
  title: { type: String, required: true, trim: true, maxlength: 180 },
  summary: { type: String, trim: true, maxlength: 500, default: '' },
  content: { type: String, trim: true, default: '' },
  titleUr: { type: String, trim: true, default: '' }, summaryUr: { type: String, trim: true, default: '' }, contentUr: { type: String, trim: true, default: '' },
  category: { type: String, required: true, enum: ['menstrual-health','pcos-hormonal-health','pregnancy','fertility','postpartum-care','general-womens-health'], index: true },
  coverImage: { url: { type: String, default: '' }, publicId: { type: String, default: '' } },
  videoUrl: { type: String, default: '' },
  question: { type: String, default: '' }, answer: { type: String, default: '' },
  tags: [{ type: String, trim: true }],
  isFeatured: { type: Boolean, default: false },
  medicallyReviewed: { type: Boolean, default: false },
  status: { type: String, enum: ['draft','published'], default: 'draft', index: true },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  publishedAt: { type: Date, default: null }
}, { timestamps: true });
educationResourceSchema.index({ status: 1, type: 1, category: 1, publishedAt: -1 });
module.exports = mongoose.model('EducationResource', educationResourceSchema);
