const mongoose = require("mongoose");
const DietaryFoodLog = require("../models/DietaryFoodLog");
const ApiError = require("../utils/ApiError");
const foodCatalogService = require("./foodCatalog.service");

const MEAL_TYPES = ["breakfast", "lunch", "dinner", "snack"];

const validateFoods = (foods) => {
  if (!Array.isArray(foods) || foods.length < 1 || foods.length > 10) {
    throw new ApiError(400, null, "Add between 1 and 10 food items.");
  }
  return foods.map((food) => {
    if (!food || typeof food.name !== "string" || !food.name.trim()) {
      throw new ApiError(400, null, "Every food item must have a name.");
    }
    if (food.name.trim().length > 100 || (food.portion && String(food.portion).length > 80)) {
      throw new ApiError(400, null, "Food name or portion is too long.");
    }
    const servings = food.servings === undefined ? 1 : Number(food.servings);
    if (!Number.isFinite(servings) || servings < 0.1 || servings > 20) throw new ApiError(400, null, "Serving quantity must be between 0.1 and 20.");
    const nutritionSnapshot = {};
    if (!food.foodItem && food.nutritionSnapshot && typeof food.nutritionSnapshot === "object") {
      for (const key of ["calories", "protein", "carbohydrates", "fat", "fibre", "iron", "calcium", "folate"]) {
        const value = food.nutritionSnapshot[key];
        if (value !== undefined && value !== "") {
          const numeric = Number(value);
          if (!Number.isFinite(numeric) || numeric < 0 || numeric > 100000) throw new ApiError(400, null, `Invalid nutrition value for ${key}.`);
          nutritionSnapshot[key] = Number(numeric.toFixed(2));
        }
      }
      if (nutritionSnapshot.calories === undefined) throw new ApiError(400, null, "Calories are required for a custom food entry.");
    }
    return { name: food.name.trim(), portion: food.portion ? String(food.portion).trim() : "", foodItem: food.foodItem || null, servings, nutritionSnapshot };
  });
};

const enrichFoods = async (foods) => Promise.all(foods.map(async (food) => {
  if (!food.foodItem) return { ...food, nutritionSnapshot: food.nutritionSnapshot || {} };
  const catalogItem = await foodCatalogService.getFoodById(food.foodItem);
  const nutritionSnapshot = Object.fromEntries(Object.entries(catalogItem.nutrition || {}).map(([key, value]) => [key, Number((value * food.servings).toFixed(2))]));
  return { ...food, name: catalogItem.name, portion: `${food.servings} × ${catalogItem.servingLabel}`, nutritionSnapshot };
}));

const validateMealType = (mealType) => {
  if (!MEAL_TYPES.includes(mealType)) {
    throw new ApiError(400, null, "Meal type must be breakfast, lunch, dinner, or snack.");
  }
};

const parseDate = (value, fieldName) => {
  const date = new Date(value);
  if (!value || Number.isNaN(date.getTime())) {
    throw new ApiError(400, null, `Please provide a valid ${fieldName} date.`);
  }
  return date;
};

const createFoodLog = async (userId, body) => {
  validateMealType(body.mealType);
  const foods = await enrichFoods(validateFoods(body.foods));
  const consumedAt = body.consumedAt === undefined ? new Date() : parseDate(body.consumedAt, "consumedAt");
  if (consumedAt > new Date()) throw new ApiError(400, null, "Food log date cannot be in the future.");
  if (body.notes !== undefined && (typeof body.notes !== "string" || body.notes.length > 500)) {
    throw new ApiError(400, null, "Notes must be text with a maximum of 500 characters.");
  }
  return DietaryFoodLog.create({
    user: userId,
    mealType: body.mealType,
    foods,
    notes: body.notes || "",
    consumedAt,
  });
};

const getFoodLogs = async (userId, query) => {
  const filter = { user: userId };
  if (query.date && (query.from || query.to)) {
    throw new ApiError(400, null, "Use either date or from/to, not both.");
  }
  if (query.date) {
    const start = parseDate(`${query.date}T00:00:00.000Z`, "date");
    const end = new Date(start);
    end.setUTCDate(end.getUTCDate() + 1);
    filter.consumedAt = { $gte: start, $lt: end };
  } else if (query.from || query.to) {
    const range = {};
    if (query.from) range.$gte = parseDate(query.from, "from");
    if (query.to) range.$lte = parseDate(query.to, "to");
    if (range.$gte && range.$lte && range.$gte > range.$lte) {
      throw new ApiError(400, null, "The from date must be earlier than or equal to the to date.");
    }
    filter.consumedAt = range;
  }
  return DietaryFoodLog.find(filter).sort({ consumedAt: -1 }).lean();
};

const updateFoodLog = async (userId, logId, body) => {
  if (!mongoose.isValidObjectId(logId)) throw new ApiError(400, null, "Invalid food log ID.");
  const log = await DietaryFoodLog.findOne({ _id: logId, user: userId });
  if (!log) throw new ApiError(404, null, "Food log not found.");
  if (body.mealType !== undefined) {
    validateMealType(body.mealType);
    log.mealType = body.mealType;
  }
  if (body.foods !== undefined) log.foods = await enrichFoods(validateFoods(body.foods));
  if (body.notes !== undefined) {
    if (typeof body.notes !== "string" || body.notes.length > 500) throw new ApiError(400, null, "Notes must be text with a maximum of 500 characters.");
    log.notes = body.notes;
  }
  if (body.consumedAt !== undefined) {
    const consumedAt = parseDate(body.consumedAt, "consumedAt");
    if (consumedAt > new Date()) throw new ApiError(400, null, "Food log date cannot be in the future.");
    log.consumedAt = consumedAt;
  }
  await log.save();
  return log;
};

const deleteFoodLog = async (userId, logId) => {
  if (!mongoose.isValidObjectId(logId)) throw new ApiError(400, null, "Invalid food log ID.");
  const deleted = await DietaryFoodLog.findOneAndDelete({ _id: logId, user: userId });
  if (!deleted) throw new ApiError(404, null, "Food log not found.");
  return deleted;
};

module.exports = { createFoodLog, getFoodLogs, updateFoodLog, deleteFoodLog };
