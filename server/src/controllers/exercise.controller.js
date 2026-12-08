const asyncHandler = require("../utils/asyncHandler");
const ApiResponse = require("../utils/ApiResponse");
const exerciseService = require("../services/exercise.service");
const { languageFromRequest } = require("../utils/localization");

exports.getLibrary = asyncHandler(async (req, res) => {
  const data = await exerciseService.getPersonalizedLibrary(req.user._id, req.query.category, languageFromRequest(req));
  return res.status(200).json(new ApiResponse(200, "Exercise library retrieved successfully.", data));
});

exports.createSession = asyncHandler(async (req, res) => {
  const session = await exerciseService.createSession(req.user._id, req.body);
  return res.status(201).json(new ApiResponse(201, "Exercise session saved successfully.", { session }));
});

exports.getSessions = asyncHandler(async (req, res) => {
  const sessions = await exerciseService.getSessions(req.user._id, req.query);
  const totalMinutes = sessions.reduce((sum, item) => sum + item.minutes, 0);
  return res.status(200).json(new ApiResponse(200, "Exercise sessions retrieved successfully.", {
    sessions,
    totalMinutes,
    sessionCount: sessions.length,
  }));
});
