const foodCatalogService = require("./foodCatalog.service");
const Patient = require("../models/Patient");
const Pregnancy = require("../models/Pregnancy");
const { calculateCurrentWeek, calculateTrimester } = require("../utils/pregnancyTimeline");

const slots = [
  {
    type: "Breakfast",
    // Breakfast is deliberately limited to familiar morning foods; daal curries are not breakfast defaults.
    names: ["omelette", "boiled egg", "anda", "paratha", "roti", "chapati", "bread", "porridge", "daliya", "sooji", "oats", "chana", "cholay", "yogurt", "lassi", "milk", "puri", "halwa", "besan chilla", "moong daal chilla"],
    categories: ["grain", "protein", "dairy", "fruit", "meal", "snack", "pulse"],
  },
  {
    type: "Lunch",
    names: ["chicken", "qeema", "keema", "biryani", "pulao", "daal", "rajma chawal", "chana", "cholay", "lobia", "karahi", "korma", "palak", "bhindi", "aloo gobi", "sabzi", "roti", "chapati", "rice", "khichri", "khichdi", "fish", "beef", "mutton", "haleem", "nihari"],
    categories: ["meal", "pulse", "protein", "vegetable", "grain"],
  },
  {
    type: "Snack",
    names: ["fruit", "apple", "banana", "guava", "orange", "mango", "papaya", "pomegranate", "strawberr", "dates", "roasted chana", "peanuts", "almonds", "walnuts", "chaat", "dahi bhallay", "dahi bara", "samosa", "pakora", "lassi", "buttermilk", "yogurt", "milk", "kheer"],
    categories: ["fruit", "dairy", "snack"],
  },
  {
    type: "Dinner",
    names: ["chicken", "qeema", "keema", "karahi", "curry", "biryani", "pulao", "daal", "lobia", "rajma", "palak", "bhindi", "aloo gobi", "sabzi", "roti", "chapati", "rice", "khichri", "khichdi", "fish", "beef", "mutton", "tikka", "kebab", "haleem"],
    categories: ["meal", "pulse", "vegetable", "protein", "grain"],
  },
];

const shuffle = (items) => {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};

const matchesSlot = (food, slot) => {
  const name = String(food.name || "").toLowerCase();
  if (slot.type === "Breakfast" && /masoor|moong daal|urad|mixed daal|chana daal|daal chawal|rajma chawal|nihari|haleem|karahi|curry|biryani|pulao|qeema|beef|mutton|fish|palak paneer|bhindi masala|aloo gobi/.test(name)) return false;
  if (!slot.categories.includes(food.category)) return false;
  return slot.names.some((term) => name.includes(term));
};

const getPersonalizedMealPlan = async (userId) => {
  const [profile, pregnancy, foods] = await Promise.all([
    Patient.findOne({ userId }).lean(),
    Pregnancy.findOne({ user: userId, isActive: true }).lean(),
    foodCatalogService.searchFoods(""),
  ]);
  const allergyAliases = {
    egg: ["egg", "eggs"], milk: ["milk", "dairy", "lactose"], wheat: ["wheat", "gluten"],
    peanut: ["peanut", "peanuts"], tree_nut: ["tree nut", "tree nuts", "almond", "walnut", "cashew", "hazelnut"],
    fish: ["fish"], shellfish: ["shellfish", "prawn", "shrimp"], soy: ["soy", "soya"],
  };
  const allergyKeys = (profile?.allergies || []).map((item) => String(item).toLowerCase().trim()).filter(Boolean);
  const normalizedAllergies = new Set();
  for (const allergy of allergyKeys) {
    const matched = Object.entries(allergyAliases).find(([, aliases]) => aliases.some((alias) => allergy === alias || allergy.includes(alias)));
    normalizedAllergies.add(matched?.[0] || allergy);
  }
  const safeFoods = foods.filter((food) => !food.allergens?.some((allergen) => normalizedAllergies.has(allergen) || normalizedAllergies.has("tree_nut") && ["almond", "walnut", "cashew", "hazelnut"].includes(allergen)));
  const isPcos = (profile?.medicalConditions || []).some((condition) => /pcos/i.test(String(condition)));
  const category = pregnancy ? "pregnancy" : isPcos ? "pcos" : "general";
  const scoreFood = (food) => {
    const n = food.nutrition || {};
    if (category === "pcos") return (n.fibre || 0) * 1.5 + (n.protein || 0) * 0.8;
    if (category === "pregnancy") return (n.protein || 0) * 0.5 + (n.iron || 0) * 1.2 + (n.folate || 0) * 0.04 + (n.calcium || 0) * 0.01;
    return (n.protein || 0) * 0.4 + (n.fibre || 0) * 0.5;
  };
  const plan = slots.map((slot) => {
    const candidates = safeFoods.filter((food) => matchesSlot(food, slot));
    const ranked = candidates.sort((a, b) => scoreFood(b) - scoreFood(a));
    // Keep some nutritional variety, then shuffle so a fresh request can produce genuinely new suggestions.
    const options = shuffle(ranked.slice(0, Math.min(40, ranked.length))).slice(0, 20).map((food) => ({
      _id: food._id,
      name: food.name,
      nameUr: food.nameUr,
      imageUrl: food.imageUrl || "",
      imageSourceUrl: food.imageSourceUrl || "",
      portion: food.servingLabel,
      category: food.category,
      nutrition: food.nutrition,
    }));
    return { type: slot.type, options };
  });
  const currentWeek = pregnancy ? calculateCurrentWeek(pregnancy.lastPeriodDate) : null;
  return {
    category,
    pregnancy: pregnancy ? { currentWeek, trimester: calculateTrimester(currentWeek) } : null,
    plan,
    notes: [
      "Breakfast options focus on common morning foods; lunch and dinner focus on main dishes; snacks focus on fruit and light foods.",
      "Choose meals and portions that suit your appetite and clinician's advice.",
      "Catalog nutrition values are estimates; homemade recipes vary by ingredients and preparation.",
      allergyKeys.length ? "Food choices were filtered using the allergens recorded in your profile. Always verify ingredients and cross-contact." : "Add allergies to your profile so Flora can filter catalog foods by listed allergens.",
    ],
  };
};
module.exports = { getPersonalizedMealPlan };
