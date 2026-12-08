const mongoose = require("mongoose");
const streamifier = require("streamifier");
const EducationArticle = require("../models/EducationArticle");
const ApiError = require("../utils/ApiError");
const cloudinary = require("../config/cloudinary");

const CATEGORIES = [
  { value: "menstrual-health", label: "Menstrual Health" },
  { value: "pcos-hormonal-health", label: "PCOS & Hormonal Health" },
  { value: "pregnancy", label: "Pregnancy" },
  { value: "fertility", label: "Fertility" },
  { value: "postpartum-care", label: "Postpartum Care" },
  { value: "general-womens-health", label: "General Women's Health" },
];

const slugify = (value = "") => value.toString().toLowerCase().trim()
  .replace(/[^a-z0-9\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");

const uploadCover = async (file) => {
  if (!file) return null;
  if (!file.mimetype || !["image/jpeg", "image/png", "image/webp"].includes(file.mimetype)) {
    throw new ApiError(400, null, "Cover image must be JPG, PNG, or WEBP.");
  }
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: "flora/education", resource_type: "image" },
      (error, result) => error ? reject(new ApiError(500, null, "Unable to upload cover image.")) : resolve({ url: result.secure_url, publicId: result.public_id })
    );
    streamifier.createReadStream(file.buffer).pipe(stream);
  });
};

const cleanPayload = (body) => {
  const payload = {};
  ["title", "summary", "content", "titleUr", "summaryUr", "contentUr", "category"].forEach((key) => {
    if (body[key] !== undefined) payload[key] = typeof body[key] === "string" ? body[key].trim() : body[key];
  });
  if (body.readingTime !== undefined) payload.readingTime = Number(body.readingTime);
  if (body.isFeatured !== undefined) payload.isFeatured = body.isFeatured === true || body.isFeatured === "true";
  if (body.status !== undefined) payload.status = body.status;
  if (body.tags !== undefined) {
    payload.tags = Array.isArray(body.tags) ? body.tags : String(body.tags).split(",");
    payload.tags = payload.tags.map((tag) => String(tag).trim()).filter(Boolean).slice(0, 12);
  }
  return payload;
};

const validateRequired = (data, partial = false) => {
  const required = ["title", "summary", "content", "category"];
  for (const field of required) {
    if (!partial && !data[field]) throw new ApiError(400, null, `${field} is required.`);
    if (partial && data[field] !== undefined && !data[field]) throw new ApiError(400, null, `${field} cannot be empty.`);
  }
  if (data.category && !CATEGORIES.some((item) => item.value === data.category)) throw new ApiError(400, null, "Select a valid article category.");
  if (data.status && !["draft", "published"].includes(data.status)) throw new ApiError(400, null, "Status must be draft or published.");
  if (data.readingTime !== undefined && (!Number.isInteger(data.readingTime) || data.readingTime < 1 || data.readingTime > 120)) throw new ApiError(400, null, "Reading time must be between 1 and 120 minutes.");
};

const uniqueSlug = async (title, excludeId = null) => {
  const base = slugify(title) || `article-${Date.now()}`;
  let slug = base;
  let count = 1;
  while (await EducationArticle.exists({ slug, ...(excludeId ? { _id: { $ne: excludeId } } : {}) })) {
    count += 1;
    slug = `${base}-${count}`;
  }
  return slug;
};

const listPublicArticles = async (query = {}) => {
  const page = Math.max(1, Number.parseInt(query.page, 10) || 1);
  const limit = Math.min(24, Math.max(1, Number.parseInt(query.limit, 10) || 9));
  const filter = { status: "published" };
  if (query.category && query.category !== "all") filter.category = query.category;
  if (query.featured === "true") filter.isFeatured = true;
  if (query.search && query.search.trim()) {
    const escaped = query.search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    filter.$or = [
      { title: { $regex: escaped, $options: "i" } },
      { summary: { $regex: escaped, $options: "i" } },
      { tags: { $regex: escaped, $options: "i" } },
    ];
  }
  const [articles, total] = await Promise.all([
    EducationArticle.find(filter).select("title slug summary category coverImage tags readingTime isFeatured publishedAt createdAt titleUr summaryUr")
      .sort({ isFeatured: -1, publishedAt: -1, createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
    EducationArticle.countDocuments(filter),
  ]);
  return { articles, pagination: { page, limit, total, totalPages: Math.ceil(total / limit) } };
};

const getPublicArticle = async (identifier) => {
  const filter = mongoose.isValidObjectId(identifier) ? { _id: identifier, status: "published" } : { slug: identifier, status: "published" };
  const article = await EducationArticle.findOne(filter).populate("author", "fullName").lean();
  if (!article) throw new ApiError(404, null, "Article not found.");
  return article;
};

const listAdminArticles = async (query = {}) => {
  const page = Math.max(1, Number.parseInt(query.page, 10) || 1);
  const limit = Math.min(50, Math.max(1, Number.parseInt(query.limit, 10) || 10));
  const filter = {};
  if (query.status && ["draft", "published"].includes(query.status)) filter.status = query.status;
  if (query.category && query.category !== "all") filter.category = query.category;
  if (query.search) {
    const escaped = query.search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    filter.$or = [{ title: { $regex: escaped, $options: "i" } }, { summary: { $regex: escaped, $options: "i" } }];
  }
  const [articles, total] = await Promise.all([
    EducationArticle.find(filter).populate("author", "fullName").sort({ updatedAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
    EducationArticle.countDocuments(filter),
  ]);
  return { articles, pagination: { page, limit, total, totalPages: Math.ceil(total / limit) } };
};

const createArticle = async (adminId, body, file) => {
  const data = cleanPayload(body);
  validateRequired(data);
  if (data.title.length > 180 || data.summary.length > 500 || data.content.length < 20) throw new ApiError(400, null, "Check article title, summary, and content length.");
  if (data.status === "published" && !data.content) throw new ApiError(400, null, "Article content is required before publishing.");
  const image = await uploadCover(file);
  const slug = await uniqueSlug(data.title);
  return EducationArticle.create({ ...data, slug, coverImage: image || undefined, author: adminId, publishedAt: data.status === "published" ? new Date() : null });
};

const updateArticle = async (id, body, file) => {
  if (!mongoose.isValidObjectId(id)) throw new ApiError(400, null, "Invalid article ID.");
  const article = await EducationArticle.findById(id);
  if (!article) throw new ApiError(404, null, "Article not found.");
  const data = cleanPayload(body);
  validateRequired(data, true);
  if (data.title && data.title !== article.title) data.slug = await uniqueSlug(data.title, id);
  const previousCoverPublicId = article.coverImage?.publicId;
  if (file) data.coverImage = await uploadCover(file);
  const wasPublished = article.status === "published";
  Object.assign(article, data);
  if (data.status === "published" && !wasPublished) article.publishedAt = new Date();
  if (data.status === "draft") article.publishedAt = null;
  await article.save();
  if (file && previousCoverPublicId) {
    try { await cloudinary.uploader.destroy(previousCoverPublicId); } catch (error) { console.error("Previous education cover cleanup failed:", error.message); }
  }
  return article;
};

const deleteArticle = async (id) => {
  if (!mongoose.isValidObjectId(id)) throw new ApiError(400, null, "Invalid article ID.");
  const article = await EducationArticle.findByIdAndDelete(id);
  if (!article) throw new ApiError(404, null, "Article not found.");
  if (article.coverImage?.publicId) {
    try { await cloudinary.uploader.destroy(article.coverImage.publicId); } catch (error) { console.error("Education cover cleanup failed:", error.message); }
  }
};

module.exports = { CATEGORIES, listPublicArticles, getPublicArticle, listAdminArticles, createArticle, updateArticle, deleteArticle };
