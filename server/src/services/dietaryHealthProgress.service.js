const DietaryHealthProgress = require("../models/DietaryHealthProgress");
const ApiError = require("../utils/ApiError");

const isValidWeekStart = (value) => {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  const todayPakistan = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Karachi", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value && date.getUTCDay() === 1 && value <= todayPakistan;
};

const validateMeasurements = (body) => {
  const unit = body.glucoseUnit || "mg/dL";
  if (!["mg/dL", "mmol/L"].includes(unit)) throw new ApiError(400, null, "Invalid glucose unit.");
  const updates = {};
  for (const field of ["weightKg", "fastingGlucose", "postMealGlucose"]) {
    if (body[field] !== undefined && body[field] !== null && body[field] !== "") {
      const value = Number(body[field]);
      if (!Number.isFinite(value)) throw new ApiError(400, null, `Invalid value for ${field}.`);
      if (field === "weightKg" && (value < 20 || value > 300)) throw new ApiError(400, null, "Weight must be between 20 and 300 kg.");
      if (field !== "weightKg") {
        const min = unit === "mmol/L" ? 1.1 : 20;
        const max = unit === "mmol/L" ? 33.3 : 600;
        if (value < min || value > max) throw new ApiError(400, null, `Glucose must be between ${min} and ${max} ${unit}.`);
      }
      updates[field] = value;
    }
  }
  if (body.glucoseUnit !== undefined) {
    if (!["mg/dL", "mmol/L"].includes(body.glucoseUnit)) throw new ApiError(400, null, "Invalid glucose unit.");
    updates.glucoseUnit = body.glucoseUnit;
  }
  if (body.notes !== undefined) updates.notes = String(body.notes).slice(0, 500);
  if (body.recordedAt !== undefined) {
    const date = new Date(body.recordedAt);
    if (Number.isNaN(date.getTime()) || date > new Date()) throw new ApiError(400, null, "Please provide a valid recording date that is not in the future.");
    updates.recordedAt = date;
  }
  return updates;
};

const saveGeneralProgress = async (userId, body) => {
  if (!isValidWeekStart(body.weekStart)) throw new ApiError(400, null, "Please provide the week's Monday date in YYYY-MM-DD format.");
  const updates = validateMeasurements(body);
  const existing = await DietaryHealthProgress.findOne({ user: userId, weekStart: body.weekStart });
  if (!Object.keys(updates).some((key) => !["glucoseUnit", "notes", "recordedAt"].includes(key)) && !existing) {
    throw new ApiError(400, null, "Provide at least one weight or glucose measurement.");
  }
  const progress = existing || new DietaryHealthProgress({ user: userId, weekStart: body.weekStart });
  Object.assign(progress, updates);
  await progress.save();
  return progress;
};

const getGeneralProgress = async (userId) => DietaryHealthProgress.find({ user: userId }).sort({ weekStart: -1 }).limit(26).lean();

module.exports = { saveGeneralProgress, getGeneralProgress };
