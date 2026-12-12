const asyncHandler = require("../utils/asyncHandler");
const ApiResponse = require("../utils/ApiResponse");
const mealPlanningService = require("../services/mealPlanning.service");
exports.getPersonalizedMealPlan = asyncHandler(async (req, res) => {
  const mealPlan = await mealPlanningService.getPersonalizedMealPlan(req.user._id);
  return res.status(200).json(new ApiResponse(200, "Personalized meal plan generated successfully.", { mealPlan }));
});
