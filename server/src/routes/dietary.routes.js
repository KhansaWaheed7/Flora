const express = require("express");
const router = express.Router();

const { protect } = require("../middlewares/auth.middleware");

const {
  saveWeeklyProgress,
  getWeeklyProgress,
  getProgressByWeek,
} = require("../controllers/dietaryProgress.controller");

const {
  createFoodLog,
  getFoodLogs,
  updateFoodLog,
  deleteFoodLog,
} = require("../controllers/dietaryFoodLog.controller");

const { getDailySummary, getWeeklySummary } = require("../controllers/dietarySummary.controller");

const {
  getCategories,
  getRecommendations,
  getCurrentRecommendations,
  getRecommendationsByTrimester,
  getPersonalizedRecommendations,
} = require("../controllers/dietaryRecommendation.controller");
const dietaryHealthProgressController = require("../controllers/dietaryHealthProgress.controller");

// All dietary endpoints require an authenticated user.
router.use(protect);

// Category discovery and category-based recommendations.
router.get("/categories", getCategories);
router.get("/recommendations", getRecommendations);
router.get("/recommendations/personalized", getPersonalizedRecommendations);

// Keep old pregnancy endpoints working for existing frontend clients.
router.get("/recommendations/current", getCurrentRecommendations);
router.get("/recommendations/trimester/:trimester", getRecommendationsByTrimester);

// Food-log summaries report tracking activity, not nutritional measurements.
router.get("/summary/daily", getDailySummary);
router.get("/summary/weekly", getWeeklySummary);

// General food logging is available to every authenticated user.
router.post("/food-logs", createFoodLog);
router.get("/food-logs", getFoodLogs);
router.put("/food-logs/:id", updateFoodLog);
router.delete("/food-logs/:id", deleteFoodLog);

// Weekly weight/glucose tracking for general health and active pregnancy.
router.post("/general-progress", dietaryHealthProgressController.saveGeneralProgress);
router.get("/general-progress", dietaryHealthProgressController.getGeneralProgress);

// Existing pregnancy-specific weekly health measurements are preserved.
router.post("/progress", saveWeeklyProgress);
router.get("/progress", getWeeklyProgress);
router.get("/progress/:week", getProgressByWeek);

module.exports = router;
