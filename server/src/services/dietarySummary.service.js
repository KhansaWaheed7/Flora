const DietaryFoodLog = require("../models/DietaryFoodLog");
const ApiError = require("../utils/ApiError");

// Flora currently uses Pakistan Standard Time for dietary date summaries.
// UTC offset is +05:00; stored timestamps remain UTC in MongoDB.
const PAKISTAN_OFFSET_MINUTES = 5 * 60;
const MEAL_TYPES = ["breakfast", "lunch", "dinner", "snack"];

const parseLocalDate = (value, fieldName = "date") => {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    throw new ApiError(400, null, `Please provide ${fieldName} in YYYY-MM-DD format.`);
  }
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) {
    throw new ApiError(400, null, `Please provide a valid ${fieldName}.`);
  }
  return date;
};

const toPakistanDateString = (date) => {
  const shifted = new Date(date.getTime() + PAKISTAN_OFFSET_MINUTES * 60 * 1000);
  return shifted.toISOString().slice(0, 10);
};

const pakistanDayBounds = (dateString) => {
  const localMidnightUtc = parseLocalDate(dateString).getTime();
  const start = new Date(localMidnightUtc - PAKISTAN_OFFSET_MINUTES * 60 * 1000);
  const end = new Date(start.getTime() + 24 * 60 * 60 * 1000);
  return { start, end };
};

const countMeals = (logs) => {
  const mealCounts = { breakfast: 0, lunch: 0, dinner: 0, snack: 0 };
  let totalFoodItems = 0;
  const nutrition = { calories: 0, protein: 0, carbohydrates: 0, fat: 0, fibre: 0, iron: 0, calcium: 0, folate: 0 };
  for (const log of logs) {
    if (mealCounts[log.mealType] !== undefined) mealCounts[log.mealType] += 1;
    totalFoodItems += Array.isArray(log.foods) ? log.foods.length : 0;
    for (const food of (log.foods || [])) {
      for (const key of Object.keys(nutrition)) nutrition[key] += Number(food.nutritionSnapshot?.[key] || 0);
    }
  }
  for (const key of Object.keys(nutrition)) nutrition[key] = Number(nutrition[key].toFixed(1));
  const loggedMealTypes = MEAL_TYPES.filter((type) => mealCounts[type] > 0);
  const missingMealTypes = MEAL_TYPES.filter((type) => mealCounts[type] === 0);
  return { totalMeals: logs.length, totalFoodItems, mealCounts, loggedMealTypes, missingMealTypes, nutrition };
};

const buildDailyInsights = (summary) => {
  const insights = [];
  if (summary.totalMeals === 0) {
    insights.push("No meals have been logged for this day yet. Add a meal whenever you are ready.");
    return insights;
  }
  insights.push(`You logged ${summary.totalMeals} meal${summary.totalMeals === 1 ? "" : "s"} and ${summary.totalFoodItems} food item${summary.totalFoodItems === 1 ? "" : "s"} today.`);
  if (summary.nutrition.calories > 0) insights.push(`Your catalog-based logged intake is approximately ${Math.round(summary.nutrition.calories)} kcal. This is an estimate from foods selected in Flora, not a complete dietary assessment.`);
  if (summary.missingMealTypes.length) {
    insights.push(`No ${summary.missingMealTypes.join(", ")} ${summary.missingMealTypes.length === 1 ? "entry has" : "entries have"} been logged. This is only a tracking reminder, not a nutrition assessment.`);
  } else {
    insights.push("You have entries for breakfast, lunch, dinner, and snacks.");
  }
  return insights;
};

const getDailySummary = async (userId, dateValue) => {
  const date = dateValue || toPakistanDateString(new Date());
  const { start, end } = pakistanDayBounds(date);
  const logs = await DietaryFoodLog.find({ user: userId, consumedAt: { $gte: start, $lt: end } })
    .sort({ consumedAt: 1 }).lean();
  const counts = countMeals(logs);
  const summary = { date, timezone: "Asia/Karachi", ...counts, insights: [] };
  summary.insights = buildDailyInsights(summary);
  return summary;
};

const getWeeklySummary = async (userId, dateValue) => {
  const selectedDate = parseLocalDate(dateValue || toPakistanDateString(new Date()));
  // Week is Monday through Sunday in Pakistan local time.
  const weekday = selectedDate.getUTCDay();
  const daysSinceMonday = (weekday + 6) % 7;
  const monday = new Date(selectedDate);
  monday.setUTCDate(monday.getUTCDate() - daysSinceMonday);
  const weekDates = Array.from({ length: 7 }, (_, index) => {
    const day = new Date(monday);
    day.setUTCDate(day.getUTCDate() + index);
    return day.toISOString().slice(0, 10);
  });
  const { start } = pakistanDayBounds(weekDates[0]);
  const { end } = pakistanDayBounds(weekDates[6]);
  const logs = await DietaryFoodLog.find({ user: userId, consumedAt: { $gte: start, $lt: end } })
    .sort({ consumedAt: 1 }).lean();
  const logsByDate = new Map(weekDates.map((date) => [date, []]));
  for (const log of logs) {
    const date = toPakistanDateString(new Date(log.consumedAt));
    if (logsByDate.has(date)) logsByDate.get(date).push(log);
  }
  const dailyBreakdown = weekDates.map((date) => ({ date, ...countMeals(logsByDate.get(date)) }));
  const totals = countMeals(logs);
  const daysWithLogs = dailyBreakdown.filter((day) => day.totalMeals > 0).length;
  const insights = [];
  if (daysWithLogs === 0) insights.push("No food logs were recorded this week. Start logging meals to build a record of your eating routine.");
  else insights.push(`You logged food on ${daysWithLogs} of 7 days this week.`);
  if (totals.nutrition.calories > 0) insights.push(`Your recorded foods total approximately ${Math.round(totals.nutrition.calories)} kcal for the week. Catalog foods and manually entered calorie estimates contribute to nutrition totals.`);
  else insights.push("Nutrition totals appear when you log catalog foods or provide a calorie estimate for a custom dish. Older free-text entries remain visible but cannot be estimated retrospectively.");
  return {
    weekStart: weekDates[0],
    weekEnd: weekDates[6],
    timezone: "Asia/Karachi",
    daysWithLogs,
    ...totals,
    dailyBreakdown,
    insights,
  };
};

module.exports = { getDailySummary, getWeeklySummary };
