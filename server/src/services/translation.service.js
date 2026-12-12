const { GoogleGenAI } = require('@google/genai');

const MODEL = process.env.GEMINI_TRANSLATION_MODEL || 'gemini-3.6-flash';
const CACHE_TTL_MS = 6 * 60 * 60 * 1000;
const cache = new Map();

function cleanText(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function cacheGet(key) {
  const entry = cache.get(key);
  if (!entry) return undefined;
  if (entry.expiresAt <= Date.now()) {
    cache.delete(key);
    return undefined;
  }
  return entry.value;
}

function cacheSet(key, value) {
  cache.set(key, { value, expiresAt: Date.now() + CACHE_TTL_MS });
  if (cache.size > 5000) {
    for (const [entryKey, entry] of cache) {
      if (entry.expiresAt <= Date.now() || cache.size > 4000) cache.delete(entryKey);
    }
  }
}

async function translateBatchToUrdu(values) {
  const unique = [...new Set(values.map(cleanText).filter(Boolean))];
  const output = new Map();
  const missing = [];

  for (const text of unique) {
    const key = `ur:${text}`;
    const cached = cacheGet(key);
    if (cached) output.set(text, cached);
    else missing.push(text);
  }
  if (!missing.length) return output;
  if (!process.env.GEMINI_API_KEY) throw new Error('GEMINI_API_KEY is not configured');

  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  // Keep batches small to avoid truncation and preserve one-to-one mapping.
  for (let offset = 0; offset < missing.length; offset += 20) {
    const batch = missing.slice(offset, offset + 20);
    const prompt = [
      'Translate each input string into natural, clear Pakistani Urdu written in Urdu script.',
      'Return ONLY a valid JSON array of strings in exactly the same order and length.',
      'Do not omit or merge items. Preserve names, URLs, email addresses, placeholders such as {name}, numbers, dates, units, medical abbreviations and HTML-free punctuation.',
      'Use accurate medical terminology; do not add advice, explanations, or facts. If a medical term is commonly used in English in Pakistan, retain it where translating it could reduce clarity.',
      'Input JSON:', JSON.stringify(batch),
    ].join('\n');
    const response = await ai.models.generateContent({ model: MODEL, contents: prompt });
    const raw = String(response.text || '').trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '');
    let translated;
    try { translated = JSON.parse(raw); } catch { throw new Error('Translation service returned invalid JSON'); }
    if (!Array.isArray(translated) || translated.length !== batch.length || translated.some((item) => typeof item !== 'string' || !item.trim())) {
      throw new Error('Translation service returned an incomplete translation batch');
    }
    batch.forEach((source, index) => {
      const value = translated[index].trim();
      output.set(source, value);
      cacheSet(`ur:${source}`, value);
    });
  }
  return output;
}

module.exports = { translateBatchToUrdu };
