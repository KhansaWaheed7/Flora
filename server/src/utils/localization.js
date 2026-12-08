const urduDictionary = require("../i18n/visibleTextUrdu.json");

const languageFromRequest = (request) => {
  const explicit = String(request?.query?.language || request?.body?.language || "").toLowerCase();
  const header = String(request?.headers?.["accept-language"] || "").toLowerCase();
  return explicit === "ur" || header.split(",")[0].trim().startsWith("ur") ? "ur" : "en";
};

const localizeText = (value, language = "en") => {
  if (typeof value !== "string" || language !== "ur") return value;
  const trimmed = value.trim();
  if (!trimmed) return value;
  const translated = urduDictionary[trimmed];
  if (!translated) return value;
  const leading = value.match(/^\s*/)?.[0] || "";
  const trailing = value.match(/\s*$/)?.[0] || "";
  return `${leading}${translated}${trailing}`;
};

// Only call this for curated, application-owned static content. User-authored
// text, messages, report values, identifiers, URLs and enum values are excluded.
const INTERNAL_KEYS = new Set([
  "_id", "id", "__v", "user", "category", "mealType", "conditionTags",
  "lifeStage", "trimester", "week", "focus", "illustration", "sourceUrl",
  "url", "provider", "key", "type", "status", "priority", "link",
  "completed", "completedAt", "createdAt", "updatedAt", "exerciseId",
]);

const localizeStaticContent = (value, language = "en", key = "") => {
  if (language !== "ur" || value == null) return value;
  if (typeof value === "string") return INTERNAL_KEYS.has(key) ? value : localizeText(value, language);
  if (Array.isArray(value)) return value.map((item) => localizeStaticContent(item, language, key));
  if (typeof value !== "object" || value instanceof Date) return value;

  const output = {};
  for (const [childKey, childValue] of Object.entries(value)) {
    if (INTERNAL_KEYS.has(childKey)) {
      output[childKey] = childValue;
    } else {
      output[childKey] = localizeStaticContent(childValue, language, childKey);
    }
  }
  return output;
};

module.exports = { languageFromRequest, localizeText, localizeStaticContent };
