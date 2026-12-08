const assert = require("node:assert/strict");
const { languageFromRequest, localizeText, localizeStaticContent } = require("../src/utils/localization");
const dictionary = require("../src/i18n/visibleTextUrdu.json");
const { categories, exercises } = require("../src/data/exercises");
const dietaryRecommendations = require("../src/data/dietaryRecommendations");
const pregnancyWeekDataset = require("../src/utils/pregnancyWeekDataset");

assert.equal(languageFromRequest({ headers: { "accept-language": "ur-PK,ur;q=0.9,en-US;q=0.8" } }), "ur");
assert.equal(languageFromRequest({ headers: { "accept-language": "en-US,en;q=0.9" } }), "en");
assert.equal(localizeText("Brisk walking", "ur"), "تیز قدموں سے چہل قدمی");
assert.equal(localizeText("Brisk walking", "en"), "Brisk walking");

const displayKeys = new Set([
  "title", "label", "description", "summary", "steps", "modifications", "caution",
  "tags", "level", "equipment", "name", "purpose", "foodSources", "notes", "overview",
  "foodsToInclude", "foodsToLimit", "foodsToAvoid", "suggestions", "hydrationTips",
  "practicalTips", "specialConsiderations", "disclaimer", "sourceNotes", "babySize",
  "babyWeight", "babyLength", "babyDevelopment", "motherChanges", "checklist",
  "warningSigns", "nutritionTips",
]);
const missing = [];
const collectMissing = (value, key = "") => {
  if (typeof value === "string" && displayKeys.has(key) && !dictionary[value]) {
    // Measurements and values are intentionally preserved rather than translated.
    if (!/^\d+(?:\.\d+)?\s?(?:cm|g|kg|ml|%|weeks?)$/i.test(value) && !/^<\s?\d+\s?g$/i.test(value)) {
      missing.push(`${key}: ${value}`);
    }
  } else if (Array.isArray(value)) {
    value.forEach((item) => collectMissing(item, key));
  } else if (value && typeof value === "object") {
    Object.entries(value).forEach(([childKey, childValue]) => collectMissing(childValue, childKey));
  }
};

collectMissing(categories);
collectMissing(exercises);
collectMissing(dietaryRecommendations);
collectMissing(pregnancyWeekDataset);
assert.deepEqual(missing, [], `Missing curated Urdu translations:\n${missing.join("\n")}`);

const localizedExercise = localizeStaticContent(exercises[0], "ur");
assert.notEqual(localizedExercise.title, exercises[0].title);
assert.equal(localizedExercise.id, exercises[0].id);
assert.equal(localizedExercise.category, exercises[0].category);

const localizedDiet = localizeStaticContent(dietaryRecommendations[0], "ur");
assert.notEqual(localizedDiet.title, dietaryRecommendations[0].title);
assert.equal(localizedDiet.category, dietaryRecommendations[0].category);

console.log(`Localization checks passed. ${Object.keys(dictionary).length} Urdu phrases loaded.`);
