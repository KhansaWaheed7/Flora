# Flora Localization Integration (Backend)

## Included changes
- Gynae Assistant reads the active language from `Accept-Language` (or `language` in the request body), asks Gemini to respond in English or Urdu, and localizes structured assessment display text while preserving IDs, option values, risk levels, and status codes.
- Medical report uploads save the selected language in report metadata and pass it to report analysis. OCR extraction, original test names, numeric values, units, reference ranges, JSON keys, and status values remain unchanged; patient-facing explanations are requested in the selected language.
- `MedicalReport.metadata.language` supports `en` and `ur`.
- Existing EducationArticle Urdu fields remain supported by the current education API; the frontend selects them for Urdu display.

## Install and run
```bash
npm install
npm run dev
```

Keep your existing local `.env` file, including your own database and AI credentials. It is intentionally not included in this source archive.

## Important implementation note
AI-generated Gynae Assistant and medical-report text can follow the selected language. Other seeded/static server content (including diet/exercise recommendations, pregnancy week guidance, notifications, and some structured clinical text) has not yet been fully converted to bilingual data. Those content sources need Urdu fields or explicit locale mappings before the backend can be considered fully localized.
