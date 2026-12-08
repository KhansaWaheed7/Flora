const asyncHandler = require("../utils/asyncHandler");
const ApiResponse = require("../utils/ApiResponse");
const service = require("../services/dietaryHealthProgress.service");

exports.saveGeneralProgress = asyncHandler(async (req, res) => {
  const progress = await service.saveGeneralProgress(req.user._id, req.body);
  res.status(200).json(new ApiResponse(200, "Weekly health progress saved successfully.", { progress }));
});
exports.getGeneralProgress = asyncHandler(async (req, res) => {
  const progress = await service.getGeneralProgress(req.user._id);
  res.status(200).json(new ApiResponse(200, "Weekly health progress retrieved successfully.", { progress }));
});
