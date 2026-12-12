const asyncHandler = require("../utils/asyncHandler");
const ApiResponse = require("../utils/ApiResponse");
const foodCatalogService = require("../services/foodCatalog.service");

exports.searchFoods = asyncHandler(async (req, res) => {
  const foods = await foodCatalogService.searchFoods(req.query.q || "");
  return res.status(200).json(new ApiResponse(200, "Food catalog retrieved successfully.", { foods }));
});
