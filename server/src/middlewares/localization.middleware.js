const { languageFromRequest, localizeText } = require("../utils/localization");

// Localizes only the API envelope message and validation-message strings.
// Response data is handled by the owning service so user-authored content,
// doctor notes, chat messages and original medical-report values stay intact.
const localizationMiddleware = (req, res, next) => {
  req.language = languageFromRequest(req);
  const originalJson = res.json.bind(res);

  res.json = (payload) => {
    if (req.language !== "ur" || !payload || typeof payload !== "object") {
      return originalJson(payload);
    }

    const localized = Array.isArray(payload) ? payload : { ...payload };
    if (typeof localized.message === "string") {
      localized.message = localizeText(localized.message, "ur");
    }
    if (localized.errors && typeof localized.errors === "object") {
      if (Array.isArray(localized.errors)) {
        localized.errors = localized.errors.map((item) =>
          typeof item === "string" ? localizeText(item, "ur") : item
        );
      } else {
        localized.errors = Object.fromEntries(
          Object.entries(localized.errors).map(([key, value]) => [
            key,
            typeof value === "string" ? localizeText(value, "ur") : value,
          ])
        );
      }
    }
    return originalJson(localized);
  };

  next();
};

module.exports = localizationMiddleware;
