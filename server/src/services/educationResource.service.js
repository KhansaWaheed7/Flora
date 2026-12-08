const mongoose = require('mongoose');
const EducationResource = require('../models/EducationResource');
const streamifier = require('streamifier');
const cloudinary = require('../config/cloudinary');
const ApiError = require('../utils/ApiError');
const TYPES = ['guide','video','flashcard','myth','faq','tip','glossary'];
const CATEGORIES = ['menstrual-health','pcos-hormonal-health','pregnancy','fertility','postpartum-care','general-womens-health'];
const clean = (body) => {
  const out = {};
  ['type','title','summary','content','titleUr','summaryUr','contentUr','category','coverImage','videoUrl','question','answer','status'].forEach(k => { if (body[k] !== undefined) out[k] = typeof body[k] === 'string' ? body[k].trim() : body[k]; });
  ['isFeatured','medicallyReviewed'].forEach(k => { if (body[k] !== undefined) out[k] = body[k] === true || body[k] === 'true'; });
  if (body.coverImage && typeof body.coverImage === 'string') { try { out.coverImage = JSON.parse(body.coverImage); } catch { /* Ignore non-JSON image values; uploaded files are handled separately. */ } }
  if (body.tags !== undefined) out.tags = (Array.isArray(body.tags) ? body.tags : String(body.tags).split(',')).map(x => String(x).trim()).filter(Boolean).slice(0, 15);
  return out;
};
const validate = (d, partial=false) => {
  if (!partial && (!d.type || !d.title || !d.category)) throw new ApiError(400, null, 'Type, title and category are required.');
  if (d.type && !TYPES.includes(d.type)) throw new ApiError(400, null, 'Invalid education resource type.');
  if (d.category && !CATEGORIES.includes(d.category)) throw new ApiError(400, null, 'Invalid category.');
  if (d.status && !['draft','published'].includes(d.status)) throw new ApiError(400, null, 'Invalid publication status.');
  if (d.status === 'published') {
    if (!d.summary) throw new ApiError(400, null, 'Add a short description before publishing.');
    if (['guide','faq','tip','glossary'].includes(d.type) && !d.content) throw new ApiError(400, null, 'Add the full learning content before publishing.');
    if (d.type === 'video' && !d.videoUrl) throw new ApiError(400, null, 'Add a video URL before publishing.');
    if (d.type === 'flashcard' && !d.answer && !d.content) throw new ApiError(400, null, 'Flashcards require an answer.');
    if (d.type === 'myth' && (!d.question || !d.answer)) throw new ApiError(400, null, 'Myth vs Fact entries require a claim and explanation.');
  }
};
exports.listPublic = async (query={}) => {
  const filter = { status:'published' };
  if (query.type && TYPES.includes(query.type)) filter.type = query.type;
  if (query.category && query.category !== 'all') filter.category = query.category;
  if (query.search) { const s=query.search.trim().replace(/[.*+?^${}()|[\\]\\]/g,'\\$&'); filter.$or=[{title:{$regex:s,$options:'i'}},{summary:{$regex:s,$options:'i'}},{content:{$regex:s,$options:'i'}},{tags:{$regex:s,$options:'i'}}]; }
  return EducationResource.find(filter).select('-author -__v').sort({isFeatured:-1,publishedAt:-1,createdAt:-1}).limit(100).lean();
};
exports.listAdmin = async (query={}) => {
  const filter={}; if(query.type && TYPES.includes(query.type)) filter.type=query.type; if(query.status && query.status!=='all') filter.status=query.status;
  return EducationResource.find(filter).sort({updatedAt:-1}).limit(200).lean();
};
const uploadCover = async (file) => {
  if (!file) return null;
  if (!file.mimetype || !['image/jpeg','image/png','image/webp'].includes(file.mimetype)) throw new ApiError(400, null, 'Cover image must be JPG, PNG, or WEBP.');
  if (file.size > 5 * 1024 * 1024) throw new ApiError(400, null, 'Cover image must be 5 MB or smaller.');
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream({ folder: 'flora/education/resources', resource_type: 'image' }, (error, result) => error ? reject(new ApiError(500, null, 'Unable to upload resource image.')) : resolve({ url: result.secure_url, publicId: result.public_id }));
    streamifier.createReadStream(file.buffer).pipe(stream);
  });
};
exports.create = async (adminId, body, file) => { const data=clean(body); validate(data); const image=await uploadCover(file); if(image) data.coverImage=image; if(data.status==='published') data.publishedAt=new Date(); return EducationResource.create({...data,author:adminId}); };
exports.update = async (id, body, file) => { if(!mongoose.isValidObjectId(id)) throw new ApiError(400,null,'Invalid resource ID.'); const doc=await EducationResource.findById(id); if(!doc) throw new ApiError(404,null,'Resource not found.'); const data=clean(body); validate(data,true); const previousCoverPublicId=doc.coverImage?.publicId; const image=await uploadCover(file); if(image) data.coverImage=image; Object.assign(doc,data); if(data.status==='published' && !doc.publishedAt) doc.publishedAt=new Date(); if(data.status==='draft') doc.publishedAt=null; await doc.save(); if(image && previousCoverPublicId) { try { await cloudinary.uploader.destroy(previousCoverPublicId); } catch(error) { console.error('Previous resource image cleanup failed:', error.message); } } return doc; };
exports.remove = async (id) => { if(!mongoose.isValidObjectId(id)) throw new ApiError(400,null,'Invalid resource ID.'); const doc=await EducationResource.findByIdAndDelete(id); if(!doc) throw new ApiError(404,null,'Resource not found.'); if(doc.coverImage?.publicId) { try { await cloudinary.uploader.destroy(doc.coverImage.publicId); } catch(error) { console.error('Resource image cleanup failed:', error.message); } } };
