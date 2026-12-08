
const mongoose = require("mongoose");

const dietaryProgressSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    pregnancy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Pregnancy",
      required: true,
    },

    week: {
      type: Number,
      required: true,
      min: 1,
      max: 42,
    },

    weightKg: {
      type: Number,
      min: 20,
      max: 300,
    },

    fastingGlucose: {
      type: Number,
      min: 1.1,
      max: 600,
    },

    postMealGlucose: {
      type: Number,
      min: 1.1,
      max: 600,
    },

    glucoseUnit: {
      type: String,
      enum: ["mg/dL", "mmol/L"],
      default: "mg/dL",
    },

    notes: {
      type: String,
      trim: true,
      maxlength: 500,
      default: "",
    },

    recordedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// One weekly progress record per pregnancy.
dietaryProgressSchema.index(
  { pregnancy: 1, week: 1 },
  { unique: true }
);

// At least one progress measurement is required.
dietaryProgressSchema.pre("validate", function () {
  if (
    this.weightKg == null &&
    this.fastingGlucose == null &&
    this.postMealGlucose == null
  ) {
    this.invalidate(
      "weightKg",
      "Provide at least one weight or glucose measurement."
    );
  }
});

module.exports = mongoose.model(
  "DietaryProgress",
  dietaryProgressSchema
);
