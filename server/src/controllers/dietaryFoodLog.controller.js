const asyncHandler = require("../utils/asyncHandler");
const ApiResponse = require("../utils/ApiResponse");
const foodLogService = require("../services/dietaryFoodLog.service");

exports.createFoodLog = asyncHandler(async (req, res) => {
  const foodLog = await foodLogService.createFoodLog(req.user._id, req.body);
  return res.status(201).json(new ApiResponse(201, "Food log created successfully.", { foodLog }));
});

exports.getFoodLogs = asyncHandler(async (req, res) => {
  const foodLogs = await foodLogService.getFoodLogs(req.user._id, req.query);
  return res.status(200).json(new ApiResponse(200, "Food logs retrieved successfully.", { foodLogs }));
});

exports.updateFoodLog = asyncHandler(async (req, res) => {
  const foodLog = await foodLogService.updateFoodLog(req.user._id, req.params.id, req.body);
  return res.status(200).json(new ApiResponse(200, "Food log updated successfully.", { foodLog }));
});

exports.deleteFoodLog = asyncHandler(async (req, res) => {
  await foodLogService.deleteFoodLog(req.user._id, req.params.id);
  return res.status(200).json(new ApiResponse(200, "Food log deleted successfully."));
});
