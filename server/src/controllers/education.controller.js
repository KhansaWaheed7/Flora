const asyncHandler = require("../utils/asyncHandler");
const ApiResponse = require("../utils/ApiResponse");
const educationService = require("../services/education.service");

exports.getCategories = asyncHandler(async (req, res) => res.status(200).json(new ApiResponse(200, "Education categories retrieved.", { categories: educationService.CATEGORIES })));
exports.getArticles = asyncHandler(async (req, res) => res.status(200).json(new ApiResponse(200, "Education articles retrieved.", await educationService.listPublicArticles(req.query))));
exports.getArticle = asyncHandler(async (req, res) => res.status(200).json(new ApiResponse(200, "Education article retrieved.", { article: await educationService.getPublicArticle(req.params.identifier) })));
exports.getAdminArticles = asyncHandler(async (req, res) => res.status(200).json(new ApiResponse(200, "Articles retrieved.", await educationService.listAdminArticles(req.query))));
exports.createArticle = asyncHandler(async (req, res) => res.status(201).json(new ApiResponse(201, "Article created successfully.", { article: await educationService.createArticle(req.user._id, req.body, req.file) })));
exports.updateArticle = asyncHandler(async (req, res) => res.status(200).json(new ApiResponse(200, "Article updated successfully.", { article: await educationService.updateArticle(req.params.id, req.body, req.file) })));
exports.deleteArticle = asyncHandler(async (req, res) => { await educationService.deleteArticle(req.params.id); return res.status(200).json(new ApiResponse(200, "Article deleted successfully.")); });

const resourceService = require("../services/educationResource.service");
exports.getResources = asyncHandler(async (req, res) => res.status(200).json(new ApiResponse(200, "Education resources retrieved.", { resources: await resourceService.listPublic(req.query) })));
exports.getAdminResources = asyncHandler(async (req, res) => res.status(200).json(new ApiResponse(200, "Education resources retrieved.", { resources: await resourceService.listAdmin(req.query) })));
exports.createResource = asyncHandler(async (req, res) => res.status(201).json(new ApiResponse(201, "Education resource created.", { resource: await resourceService.create(req.user._id, req.body, req.file) })));
exports.updateResource = asyncHandler(async (req, res) => res.status(200).json(new ApiResponse(200, "Education resource updated.", { resource: await resourceService.update(req.params.id, req.body, req.file) })));
exports.deleteResource = asyncHandler(async (req, res) => { await resourceService.remove(req.params.id); return res.status(200).json(new ApiResponse(200, "Education resource deleted.")); });
