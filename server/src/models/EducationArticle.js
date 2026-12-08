const mongoose = require("mongoose");

const educationArticleSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 180 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    summary: { type: String, required: true, trim: true, maxlength: 500 },
    content: { type: String, required: true, trim: true },
    // Optional Urdu fields are ready for the Language Localization module.
    titleUr: { type: String, trim: true, maxlength: 180, default: "" },
    summaryUr: { type: String, trim: true, maxlength: 500, default: "" },
    contentUr: { type: String, trim: true, default: "" },
    category: {
      type: String,
      required: true,
      enum: ["menstrual-health", "pcos-hormonal-health", "pregnancy", "fertility", "postpartum-care", "general-womens-health"],
      index: true,
    },
    coverImage: {
      url: { type: String, default: "" },
      publicId: { type: String, default: "" },
    },
    tags: [{ type: String, trim: true, maxlength: 30 }],
    readingTime: { type: Number, min: 1, max: 120, default: 5 },
    status: { type: String, enum: ["draft", "published"], default: "draft", index: true },
    isFeatured: { type: Boolean, default: false, index: true },
    author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    publishedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

educationArticleSchema.index({ status: 1, category: 1, publishedAt: -1 });
educationArticleSchema.index({ title: "text", summary: "text", tags: "text" });

module.exports = mongoose.model("EducationArticle", educationArticleSchema);
