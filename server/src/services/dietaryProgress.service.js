const DietaryProgress = require("../models/DietaryProgress");
const Pregnancy = require("../models/Pregnancy");
const ApiError = require("../utils/ApiError");

const {
  calculateCurrentWeek,
} = require("../utils/pregnancyTimeline");

// Get the patient's active pregnancy.
const getActivePregnancy = async (userId) => {
  const pregnancy = await Pregnancy.findOne({
    user: userId,
    isActive: true,
  });

  if (!pregnancy) {
    throw new ApiError(
      404,
      null,
      "No active pregnancy found."
    );
  }

  return pregnancy;
};

// Save or update weekly dietary progress.
const saveWeeklyProgress = async (userId, body) => {
  const pregnancy = await getActivePregnancy(userId);

  const week = Number(body.week);

  if (
    !Number.isInteger(week) ||
    week < 1 ||
    week > 42
  ) {
    throw new ApiError(
      400,
      null,
      "Please provide a valid pregnancy week."
    );
  }

  const currentWeek = calculateCurrentWeek(
    pregnancy.lastPeriodDate
  );

  if (week > currentWeek) {
    throw new ApiError(
      400,
      null,
      "You cannot record progress for a future pregnancy week."
    );
  }

  const allowedFields = [
    "weightKg",
    "fastingGlucose",
    "postMealGlucose",
  ];

  const glucoseUnit = body.glucoseUnit || "mg/dL";
  if (!["mg/dL", "mmol/L"].includes(glucoseUnit)) {
    throw new ApiError(400, null, "Invalid glucose unit.");
  }
  const updates = {};

  allowedFields.forEach((field) => {
    if (
      body[field] !== undefined &&
      body[field] !== null &&
      body[field] !== ""
    ) {
      updates[field] = Number(body[field]);

      if (!Number.isFinite(updates[field])) {
        throw new ApiError(
          400,
          null,
          `Invalid value for ${field}.`
        );
      }
      if (field !== "weightKg") {
        const min = glucoseUnit === "mmol/L" ? 1.1 : 20;
        const max = glucoseUnit === "mmol/L" ? 33.3 : 600;
        if (updates[field] < min || updates[field] > max) {
          throw new ApiError(400, null, `Glucose must be between ${min} and ${max} ${glucoseUnit}.`);
        }
      }
    }
  });

  if (body.glucoseUnit !== undefined) {
    if (
      !["mg/dL", "mmol/L"].includes(body.glucoseUnit)
    ) {
      throw new ApiError(
        400,
        null,
        "Invalid glucose unit."
      );
    }

    updates.glucoseUnit = body.glucoseUnit;
  }

  if (body.notes !== undefined) {
    updates.notes = body.notes;
  }

  if (body.recordedAt !== undefined) {
    const recordedAt = new Date(body.recordedAt);

    if (Number.isNaN(recordedAt.getTime())) {
      throw new ApiError(
        400,
        null,
        "Invalid recording date."
      );
    }

    if (recordedAt > new Date()) {
      throw new ApiError(
        400,
        null,
        "Recording date cannot be in the future."
      );
    }

    updates.recordedAt = recordedAt;
  }

  const existing = await DietaryProgress.findOne({
    user: userId,
    pregnancy: pregnancy._id,
    week,
  });

  if (
    Object.keys(updates).length === 0 &&
    !existing
  ) {
    throw new ApiError(
      400,
      null,
      "Provide at least one progress measurement."
    );
  }

  const progress = existing ||
    new DietaryProgress({
      user: userId,
      pregnancy: pregnancy._id,
      week,
    });

  Object.assign(progress, updates);

  await progress.save();

  return progress;
};

// Get all weekly progress records.
const getWeeklyProgress = async (userId) => {
  const pregnancy = await getActivePregnancy(userId);

  return DietaryProgress.find({
    user: userId,
    pregnancy: pregnancy._id,
  })
    .sort({ week: -1 })
    .lean();
};

// Get progress for a particular week.
const getProgressByWeek = async (userId, week) => {
  const pregnancy = await getActivePregnancy(userId);

  const progress = await DietaryProgress.findOne({
    user: userId,
    pregnancy: pregnancy._id,
    week: Number(week),
  }).lean();

  if (!progress) {
    throw new ApiError(
      404,
      null,
      "Progress record not found for this week."
    );
  }

  return progress;
};

module.exports = {
  saveWeeklyProgress,
  getWeeklyProgress,
  getProgressByWeek,
};