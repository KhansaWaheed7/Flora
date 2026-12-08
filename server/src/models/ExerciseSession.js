const mongoose = require("mongoose");

const exerciseSessionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    exerciseId: { type: String, required: true, trim: true },
    exerciseTitle: { type: String, required: true, trim: true, maxlength: 120 },
    category: { type: String, required: true, trim: true, maxlength: 40 },
    minutes: { type: Number, required: true, min: 1, max: 240 },
    completedAt: { type: Date, required: true, default: Date.now, index: true },
  },
  { timestamps: true }
);

exerciseSessionSchema.index({ user: 1, completedAt: -1 });
module.exports = mongoose.model("ExerciseSession", exerciseSessionSchema);
