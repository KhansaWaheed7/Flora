const Profile = require("../models/Profile");
const Pregnancy = require("../models/Pregnancy");
const DietaryRecommendation = require("../models/DietaryRecommendation");
const { calculateCurrentWeek, calculateTrimester } = require("../utils/pregnancyTimeline");
const { localizeStaticContent, localizeText } = require("../utils/localization");

const allergyTerms = (allergies = []) => {
  const terms = new Set();
  allergies.forEach((value) => {
    const key = String(value).toLowerCase().trim();
    if (!key) return;
    terms.add(key);
    if (/peanut|nut/.test(key)) ["peanut", "almond", "walnut", "nuts"].forEach((v) => terms.add(v));
    if (/milk|dairy|lactose/.test(key)) ["milk", "yogurt", "dairy", "cheese", "butter"].forEach((v) => terms.add(v));
    if (/egg/.test(key)) terms.add("egg");
    if (/wheat|gluten/.test(key)) ["wheat", "roti", "bread", "daliya"].forEach((v) => terms.add(v));
    if (/fish|seafood/.test(key)) ["fish", "seafood", "prawn", "shrimp"].forEach((v) => terms.add(v));
    if (/soy/.test(key)) terms.add("soy");
  });
  return [...terms];
};

const safeText = (value, terms) => !terms.some((term) => value.toLowerCase().includes(term));

const getPersonalizedRecommendations = async (userId, language = "en") => {
  const [profile, pregnancy] = await Promise.all([
    Profile.findOne({ user: userId }).lean(),
    Pregnancy.findOne({ user: userId, isActive: true }).lean(),
  ]);
  const conditions = (profile?.medicalConditions || []).map((item) => String(item).toLowerCase());
  const allergies = profile?.allergies || [];
  const pcos = conditions.some((item) => item.includes("pcos"));
  const currentWeek = pregnancy ? calculateCurrentWeek(pregnancy.lastPeriodDate) : null;
  const trimester = pregnancy ? calculateTrimester(currentWeek) : null;
  const age = profile?.dateOfBirth ? Math.max(0, Math.floor((Date.now() - new Date(profile.dateOfBirth).getTime()) / (365.2425 * 24 * 60 * 60 * 1000))) : null;
  const category = pregnancy ? "pregnancy" : pcos ? "pcos" : "general";
  const filter = { category };
  if (category === "pregnancy") filter.trimester = trimester;
  let recommendations = await DietaryRecommendation.find(filter).lean();
  const terms = allergyTerms(allergies);

  const conditionRules = [];
  if (conditions.some((item) => /anaemia|anemia|iron deficiency/.test(item))) {
    conditionRules.push({
      label: "iron-supportive food options",
      keywords: ["daal", "lentil", "chana", "bean", "spinach", "meat", "chicken", "egg"],
      note: "Your profile mentions anaemia/low iron, so iron-containing meal ideas are prioritized where available. Food suggestions do not replace blood tests or prescribed treatment.",
    });
  }
  if (conditions.some((item) => /diabetes|prediabetes|gestational diabetes/.test(item))) {
    conditionRules.push({
      label: "balanced carbohydrate pairings",
      keywords: ["whole-wheat", "whole wheat", "daal", "lentil", "chana", "bean", "vegetable", "egg", "chicken", "fish", "yogurt"],
      note: "Your profile mentions a glucose-related condition, so balanced meals with protein or fibre are prioritized. Portion sizes and glucose targets must follow your clinician's plan.",
    });
  }
  if (conditions.some((item) => /hypertension|high blood pressure/.test(item))) {
    conditionRules.push({
      label: "heart-conscious meal choices",
      keywords: ["daal", "lentil", "bean", "vegetable", "fruit", "fish", "chicken", "whole-wheat"],
      note: "Your profile mentions high blood pressure. Choose mostly home-cooked, minimally processed foods; your clinician can advise on an appropriate sodium target.",
    });
  }

  recommendations = recommendations.map((item) => ({
    ...item,
    foodsToInclude: (item.foodsToInclude || []).filter((food) => safeText(food, terms)),
    meals: (item.meals || []).map((meal) => ({
      ...meal,
      suggestions: (meal.suggestions || []).filter((suggestion) => safeText(suggestion, terms)).sort((a, b) => {
        const score = (value) => conditionRules.reduce((total, rule) => total + rule.keywords.filter((word) => value.toLowerCase().includes(word)).length, 0);
        return score(b) - score(a);
      }),
    })).filter((meal) => meal.suggestions.length),
  }));

  return {
    category,
    pregnancy: pregnancy ? { currentWeek, trimester } : null,
    profileContext: {
      allergies,
      medicalConditions: profile?.medicalConditions || [],
      age,
      heightCm: profile?.height || null,
      weightKg: profile?.weight || null,
      bmi: profile?.height && profile?.weight
        ? Number((profile.weight / ((profile.height / 100) ** 2)).toFixed(1))
        : null,
      hasHeightAndWeight: Boolean(profile?.height && profile?.weight),
      profileNeedsCompletion: !profile || !profile.height || !profile.weight,
    },
    recommendations: localizeStaticContent(recommendations, language),
    personalizationNotes: [
      localizeText("Meal ideas are selected from Flora's reviewed educational library and filtered against allergies listed in your profile.", language),
      pcos && !pregnancy ? localizeText("PCOS-related guidance is selected because PCOS appears in your health profile.", language) : null,
      pregnancy ? localizeText(`Pregnancy guidance is matched to your current trimester (${trimester}).`, language) : null,
      ...conditionRules.map((rule) => localizeText(rule.note, language)),
      conditions.some((item) => /kidney|renal/.test(item)) ? localizeText("Your profile mentions a kidney condition. Kidney diets can require specific potassium, phosphorus, protein and fluid adjustments, so Flora does not tailor these meals for that condition; please use a renal dietitian's advice.", language) : null,
      conditions.length && !pcos && conditionRules.length === 0 ? localizeText("Your listed health conditions are shown as context; these meal ideas do not replace a condition-specific plan from your clinician.", language) : null,
    ].filter(Boolean),
  };
};

module.exports = { getPersonalizedRecommendations };
