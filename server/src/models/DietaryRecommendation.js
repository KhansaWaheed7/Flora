const mongoose = require("mongoose");

const nutrientSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    purpose: { type: String, trim: true, default: "" },
    dailyIntake: { type: String, trim: true, default: "" },
    foodSources: [{ type: String, trim: true }],
    notes: { type: String, trim: true, default: "" },
  },
  { _id: false }
);

const mealSchema = new mongoose.Schema(
  {
    mealType: {
      type: String,
      enum: ["breakfast", "morning_snack", "lunch", "evening_snack", "dinner"],
      required: true,
    },
    suggestions: [{ type: String, trim: true }],
  },
  { _id: false }
);

const dietaryRecommendationSchema = new mongoose.Schema(
  {
    category: {
      type: String,
      enum: ["general", "pcos", "pregnancy", "postpartum", "menstrual_health"],
      required: true,
      index: true,
    },
    title: { type: String, required: true, trim: true },
    overview: { type: String, required: true, trim: true },
    conditionTags: [{ type: String, trim: true, lowercase: true }],
    lifeStage: {
      type: String,
      enum: ["all", "reproductive", "pregnancy", "postpartum"],
      default: "all",
    },
    trimester: {
      type: Number,
      enum: [1, 2, 3],
      required: function () { return this.category === "pregnancy"; },
    },
    nutrients: [nutrientSchema],
    foodsToInclude: [{ type: String, trim: true }],
    foodsToLimit: [{ type: String, trim: true }],
    foodsToAvoid: [{ type: String, trim: true }],
    meals: [mealSchema],
    hydrationTips: [{ type: String, trim: true }],
    practicalTips: [{ type: String, trim: true }],
    specialConsiderations: [{ type: String, trim: true }],
    disclaimer: {
      type: String,
      trim: true,
      default: "General educational information only. It is not a diagnosis or an individualized diet plan. Consult a qualified healthcare professional for personal medical or nutritional advice.",
    },
    sourceNotes: [{ type: String, trim: true }],
  },
  { timestamps: true }
);

dietaryRecommendationSchema.index(
  { category: 1, trimester: 1, title: 1 },
  { unique: true, name: "dietary_category_trimester_title_unique" }
);

module.exports = mongoose.model("DietaryRecommendation", dietaryRecommendationSchema);
