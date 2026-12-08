const asyncHandler = require("../utils/asyncHandler");
const ApiResponse = require("../utils/ApiResponse");
const dietaryRecommendationService = require("../services/dietaryRecommendation.service");
const { languageFromRequest } = require("../utils/localization");

exports.getCategories = asyncHandler(async (req, res) => {
  const categories = dietaryRecommendationService.getCategories(languageFromRequest(req));
  return res.status(200).json(
    new ApiResponse(200, "Dietary categories retrieved successfully.", { categories })
  );
});

// GET /dietary/recommendations?category=general
// Pregnancy can optionally include ?trimester=1|2|3.
exports.getRecommendations = asyncHandler(async (req, res) => {
  const category = req.query.category || "general";
  const recommendations = await dietaryRecommendationService.getRecommendations({
    category,
    trimester: req.query.trimester,
    language: languageFromRequest(req),
  });

  return res.status(200).json(
    new ApiResponse(200, "Dietary recommendations retrieved successfully.", {
      category,
      ...(category === "pregnancy" && req.query.trimester
        ? { trimester: Number(req.query.trimester) }
        : {}),
      recommendations,
    })
  );
});

// Backward-compatible endpoint for a logged-in patient's active pregnancy.
exports.getCurrentRecommendations = asyncHandler(async (req, res) => {
  const data = await dietaryRecommendationService.getCurrentRecommendations(req.user._id, languageFromRequest(req));
  return res.status(200).json(
    new ApiResponse(200, "Dietary recommendations retrieved successfully.", data)
  );
});

// Backward-compatible endpoint.
exports.getRecommendationsByTrimester = asyncHandler(async (req, res) => {
  const recommendations = await dietaryRecommendationService.getRecommendationsByTrimester(
    req.params.trimester,
    languageFromRequest(req)
  );
  return res.status(200).json(
    new ApiResponse(200, "Dietary recommendations retrieved successfully.", {
      category: "pregnancy",
      trimester: Number(req.params.trimester),
      recommendations,
    })
  );
});


// GET /dietary/recommendations/personalized
exports.getPersonalizedRecommendations = asyncHandler(async (req, res) => {
  const service = require("../services/dietaryPersonalization.service");
  const data = await service.getPersonalizedRecommendations(req.user._id, languageFromRequest(req));
  return res.status(200).json(
    new ApiResponse(200, "Profile-aware dietary suggestions retrieved successfully.", data)
  );
});
