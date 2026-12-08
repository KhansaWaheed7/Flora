const asyncHandler = require("../utils/asyncHandler");
const ApiResponse = require("../utils/ApiResponse");
const dietarySummaryService = require("../services/dietarySummary.service");

exports.getDailySummary = asyncHandler(async (req, res) => {
  const summary = await dietarySummaryService.getDailySummary(req.user._id, req.query.date);
  return res.status(200).json(new ApiResponse(200, "Daily dietary summary retrieved successfully.", { summary }));
});

exports.getWeeklySummary = asyncHandler(async (req, res) => {
  const summary = await dietarySummaryService.getWeeklySummary(req.user._id, req.query.date);
  return res.status(200).json(new ApiResponse(200, "Weekly dietary summary retrieved successfully.", { summary }));
});
