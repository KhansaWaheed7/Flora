const mongoose = require("mongoose");

const nutritionSchema = new mongoose.Schema({
  calories: { type: Number, min: 0, default: 0 },
  protein: { type: Number, min: 0, default: 0 },
  carbohydrates: { type: Number, min: 0, default: 0 },
  fat: { type: Number, min: 0, default: 0 },
  fibre: { type: Number, min: 0, default: 0 },
  iron: { type: Number, min: 0, default: 0 },
  calcium: { type: Number, min: 0, default: 0 },
  folate: { type: Number, min: 0, default: 0 },
}, { _id: false });

const foodItemSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, unique: true },
  nameUr: { type: String, trim: true, default: "" },
  category: { type: String, enum: ["grain", "pulse", "protein", "dairy", "vegetable", "fruit", "meal", "snack"], default: "meal" },
  servingLabel: { type: String, required: true },
  servingGrams: { type: Number, min: 1, required: true },
  allergens: [{ type: String, lowercase: true, trim: true }],
  ingredients: [{ type: String, lowercase: true, trim: true }],
  nutrition: { type: nutritionSchema, required: true },
  imageUrl: { type: String, trim: true, default: "" },
  imageSourceUrl: { type: String, trim: true, default: "" },
  source: { type: String, default: "Curated educational estimate; recipe and portion variation applies." },
  isActive: { type: Boolean, default: true, index: true },
}, { timestamps: true });
foodItemSchema.index({ name: "text", nameUr: "text" });
module.exports = mongoose.model("FoodItem", foodItemSchema);
