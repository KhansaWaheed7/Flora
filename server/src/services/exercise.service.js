const Profile = require("../models/Profile");
const Pregnancy = require("../models/Pregnancy");
const ExerciseSession = require("../models/ExerciseSession");
const { categories, exercises } = require("../data/exercises");
const { calculateCurrentWeek, calculateTrimester } = require("../utils/pregnancyTimeline");
const { localizeStaticContent, localizeText } = require("../utils/localization");

const getContext = async (userId) => {
  const [profile, pregnancy] = await Promise.all([
    Profile.findOne({ user: userId }).lean(),
    Pregnancy.findOne({ user: userId, isActive: true }).lean(),
  ]);
  const conditions = (profile?.medicalConditions || []).map((value) => String(value).toLowerCase());
  const isPcos = conditions.some((value) => value.includes("pcos"));
  const highRiskPregnancyTerms = [
    "placenta previa", "preeclampsia", "pre-eclampsia", "cervical insufficiency",
    "preterm labor", "preterm labour", "pregnancy bleeding", "heart disease",
    "severe anemia", "severe anaemia",
  ];
  const clinicalReviewNeeded = Boolean(pregnancy && conditions.some((value) =>
    highRiskPregnancyTerms.some((term) => value.includes(term))
  ));
  const currentWeek = pregnancy ? calculateCurrentWeek(pregnancy.lastPeriodDate) : null;
  const trimester = pregnancy ? calculateTrimester(currentWeek) : null;
  return {
    profile,
    conditions,
    category: pregnancy ? "pregnancy" : isPcos ? "pcos" : "general",
    pregnancy: pregnancy ? { currentWeek, trimester } : null,
    clinicalReviewNeeded,
  };
};

const getPersonalizedLibrary = async (userId, categoryFilter, language = "en") => {
  const context = await getContext(userId);
  let list = exercises;
  if (context.clinicalReviewNeeded) {
    list = [];
  } else if (context.pregnancy) {
    list = list.filter((item) => item.pregnancySuitable || item.category === "pregnancy" || item.category === "pelvic-floor");
  } else if (context.category === "pcos") {
    list = list.filter((item) => item.focus.includes("pcos") || ["yoga", "pilates", "pelvic-floor"].includes(item.category));
  }
  if (categoryFilter && categoryFilter !== "all") list = list.filter((item) => item.category === categoryFilter);

  const recommendedIds = context.clinicalReviewNeeded
    ? []
    : context.pregnancy
    ? ["pregnancy-walking", "prenatal-yoga", "sit-to-stand", "pelvic-floor-awareness"]
    : context.category === "pcos"
      ? ["brisk-walking", "wall-push-up", "march-in-place", "cat-cow"]
      : ["brisk-walking", "sit-to-stand", "wall-push-up", "standing-side-stretch"];

  const localizedCategories = localizeStaticContent(categories, language);
  const localizedExercises = localizeStaticContent(list, language);
  const localizedRecommended = localizedExercises.filter((item) => recommendedIds.includes(item.id)).slice(0, 4);

  return {
    categories: localizedCategories,
    exercises: localizedExercises,
    recommended: localizedRecommended,
    context: {
      category: context.category,
      pregnancy: context.pregnancy,
      clinicalReviewNeeded: context.clinicalReviewNeeded,
      conditions: context.conditions,
      profileComplete: Boolean(context.profile),
      note: localizeText(context.clinicalReviewNeeded
        ? "Your profile includes a condition that may need individualized pregnancy exercise advice. Flora has paused exercise suggestions until you confirm an appropriate plan with your maternity clinician."
        : context.pregnancy
        ? "Pregnancy exercises are shown as general options only. Confirm your personal exercise plan with your maternity clinician."
        : context.category === "pcos"
          ? "These are general movement ideas selected for your profile, not a treatment plan for PCOS."
          : "Choose a pace that suits your current fitness and build up gradually.", language),
    },
  };
};

const createSession = async (userId, payload) => {
  const exercise = exercises.find((item) => item.id === payload.exerciseId);
  if (!exercise) {
    const error = new Error("Exercise was not found.");
    error.statusCode = 404;
    throw error;
  }
  const minutes = Number(payload.minutes);
  if (!Number.isFinite(minutes) || minutes < 1 || minutes > 240) {
    const error = new Error("Enter exercise time between 1 and 240 minutes.");
    error.statusCode = 400;
    throw error;
  }
  return ExerciseSession.create({
    user: userId,
    exerciseId: exercise.id,
    exerciseTitle: exercise.title,
    category: exercise.category,
    minutes,
    completedAt: payload.completedAt ? new Date(payload.completedAt) : new Date(),
  });
};

const getSessions = async (userId, query = {}) => {
  const now = new Date();
  const from = query.from ? new Date(query.from) : new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const to = query.to ? new Date(query.to) : now;
  return ExerciseSession.find({
    user: userId,
    completedAt: { $gte: from, $lte: to },
  }).sort({ completedAt: -1 }).limit(100).lean();
};

module.exports = { getPersonalizedLibrary, createSession, getSessions };
