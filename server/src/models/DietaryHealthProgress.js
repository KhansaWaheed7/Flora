const mongoose = require("mongoose");

const dietaryHealthProgressSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    weekStart: { type: String, required: true },
    weightKg: { type: Number, min: 20, max: 300 },
    fastingGlucose: { type: Number, min: 1.1, max: 600 },
    postMealGlucose: { type: Number, min: 1.1, max: 600 },
    glucoseUnit: { type: String, enum: ["mg/dL", "mmol/L"], default: "mg/dL" },
    notes: { type: String, trim: true, maxlength: 500, default: "" },
    recordedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

dietaryHealthProgressSchema.index(
  { user: 1, weekStart: 1 },
  { unique: true, name: "dietary_health_progress_week_unique" }
);

dietaryHealthProgressSchema.pre("validate", function () {
  if (this.weightKg == null && this.fastingGlucose == null && this.postMealGlucose == null) {
    this.invalidate("weightKg", "Provide at least one weight or glucose measurement.");
  }
});

module.exports = mongoose.model("DietaryHealthProgress", dietaryHealthProgressSchema);
