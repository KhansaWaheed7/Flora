const mongoose = require("mongoose");

const foodItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    portion: { type: String, trim: true, maxlength: 80, default: "" },
    foodItem: { type: mongoose.Schema.Types.ObjectId, ref: "FoodItem", default: null },
    servings: { type: Number, min: 0.1, max: 20, default: 1 },
    nutritionSnapshot: {
      calories: { type: Number, min: 0, default: 0 },
      protein: { type: Number, min: 0, default: 0 },
      carbohydrates: { type: Number, min: 0, default: 0 },
      fat: { type: Number, min: 0, default: 0 },
      fibre: { type: Number, min: 0, default: 0 },
      iron: { type: Number, min: 0, default: 0 },
      calcium: { type: Number, min: 0, default: 0 },
      folate: { type: Number, min: 0, default: 0 },
    },
  },
  { _id: true }
);

const dietaryFoodLogSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    mealType: {
      type: String,
      required: true,
      enum: ["breakfast", "lunch", "dinner", "snack"],
    },
    foods: {
      type: [foodItemSchema],
      required: true,
      validate: {
        validator: (items) => Array.isArray(items) && items.length >= 1 && items.length <= 10,
        message: "Add between 1 and 10 food items.",
      },
    },
    notes: { type: String, trim: true, maxlength: 500, default: "" },
    consumedAt: { type: Date, required: true, default: Date.now, index: true },
  },
  { timestamps: true }
);

dietaryFoodLogSchema.index({ user: 1, consumedAt: -1 });

module.exports = mongoose.model("DietaryFoodLog", dietaryFoodLogSchema);
