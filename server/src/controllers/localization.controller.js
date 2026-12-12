const { translateBatchToUrdu } = require('../services/translation.service');

async function translateTextBatch(req, res, next) {
  try {
    const texts = Array.isArray(req.body?.texts) ? req.body.texts : [];
    if (texts.length > 50 || texts.some((text) => typeof text !== 'string' || text.length > 4000)) {
      return res.status(400).json({ success: false, message: 'Please provide up to 50 text strings, each no longer than 4000 characters.' });
    }
    const clean = [...new Set(texts.map((text) => text.trim()).filter(Boolean))];
    if (!clean.length) return res.json({ success: true, translations: {} });
    const translated = await translateBatchToUrdu(clean);
    return res.json({ success: true, translations: Object.fromEntries(translated) });
  } catch (error) {
    return next(error);
  }
}

module.exports = { translateTextBatch };
