const DietaryRecommendation = require("../models/DietaryRecommendation");
const Pregnancy = require("../models/Pregnancy");
const ApiError = require("../utils/ApiError");
const { localizeStaticContent } = require("../utils/localization");

const CATEGORIES = [
  { id: "general", name: "General Women's Nutrition", description: "Everyday balanced nutrition for women." },
  { id: "pcos", name: "PCOS Nutrition", description: "General food and lifestyle education for people with PCOS." },
  { id: "pregnancy", name: "Pregnancy Nutrition", description: "Pregnancy food guidance, organized by trimester." },
  { id: "postpartum", name: "Postpartum Nutrition", description: "Nutrition during recovery after childbirth and breastfeeding." },
  { id: "menstrual_health", name: "Menstrual Health Nutrition", description: "Nutrition and practical food guidance around menstruation." },
];

const validCategories = CATEGORIES.map((item) => item.id);

const getCategories = (language = "en") => localizeStaticContent(CATEGORIES, language);

const getRecommendations = async ({ category = "general", trimester, language = "en" } = {}) => {
  if (!validCategories.includes(category)) {
    throw new ApiError(400, null, "Please provide a valid dietary category.");
  }

  const filter = { category };

  if (category === "pregnancy") {
    if (trimester !== undefined && trimester !== "") {
      const trimesterNumber = Number(trimester);
      if (![1, 2, 3].includes(trimesterNumber)) {
        throw new ApiError(400, null, "Please provide a valid pregnancy trimester (1, 2 or 3).");
      }
      filter.trimester = trimesterNumber;
    }
  } else if (trimester !== undefined && trimester !== "") {
    throw new ApiError(400, null, "Trimester can only be used with pregnancy recommendations.");
  }

  const recommendations = await DietaryRecommendation.find(filter)
    .sort(category === "pregnancy" ? { trimester: 1, createdAt: -1 } : { createdAt: -1 })
    .lean();
  return localizeStaticContent(recommendations, language);
};

// Backward-compatible helper for existing pregnancy endpoints.
const getRecommendationsByTrimester = async (trimester, language = "en") =>
  getRecommendations({ category: "pregnancy", trimester, language });

const getCurrentRecommendations = async (userId, language = "en") => {
  const pregnancy = await Pregnancy.findOne({
    user: userId,
    isActive: true,
  }).select("trimester currentWeek");

  if (!pregnancy) {
    throw new ApiError(404, null, "No active pregnancy found.");
  }

  const recommendations = await getRecommendations({
    category: "pregnancy",
    trimester: pregnancy.trimester,
    language,
  });

  return {
    category: "pregnancy",
    trimester: pregnancy.trimester,
    currentWeek: pregnancy.currentWeek,
    recommendations,
  };
};

module.exports = {
  CATEGORIES,
  getCategories,
  getRecommendations,
  getRecommendationsByTrimester,
  getCurrentRecommendations,
};
