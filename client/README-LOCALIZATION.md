# Flora Localization Integration (Frontend)

## Included changes
- `src/context/LanguageContext.jsx`: shared EN/UR language state, persisted in `localStorage` as `flora.language`, and document `lang`/`dir` updates.
- `src/i18n/translations.js`: centralized English and Urdu translation dictionary.
- `src/components/common/LanguageSwitcher.jsx`: reusable language selector.
- Language selectors integrated into the patient, doctor, admin, authentication, and public landing layouts.
- RTL layout and Urdu font rules added to `src/index.css`.
- API requests send the active language in the `Accept-Language` header.
- Education library/article screens use the existing Urdu article fields (`titleUr`, `summaryUr`, `contentUr`) and fall back to English if Urdu content is missing.

## Install and run
```bash
npm install
npm run dev
```

## Important implementation note
This is the localization foundation and the integrated bilingual surfaces listed above. A number of feature-page labels, tables, forms, reminders, and static informational paragraphs in the existing cycle, PCOS, pregnancy, diet, exercise, chat, doctor, and admin screens are still hard-coded in English. They need to be migrated page-by-page to `useLanguage()` / `t()` before the entire product can be described as fully translated. Existing business logic and API contracts were otherwise left intact.

The language preference is browser-local (same browser/device), not yet synchronized to a user profile across devices.

Keep your existing local `.env` file; it is intentionally not included in this source archive.

## Feature-page localization pass
- Added `src/i18n/visibleText.js` with reviewed exact-match Urdu copy for the cycle tracker, PCOS assessment/questionnaire, pregnancy tracking, dietary guidance, and exercise library.
- Added `src/components/common/LocalizationDomBridge.jsx`, mounted by `App.jsx`, to translate legacy feature-page text, placeholders, accessible labels and titles when the language changes. Exact matching is intentional: unmatched content, patient-entered values, dates, numbers and clinical measurements are left unchanged.
- The bridge also covers strings returned by the exercise library when their exact English copy is in the reviewed dictionary.
- This pass does not translate every possible dynamic sentence returned by pregnancy records, report OCR, doctor messages, or user-authored content. Those require localized source data or language-aware generation and should not be machine-rewritten in the browser.
- The backend archive is unchanged in this pass; only the frontend feature pages were updated.

## Validation
- `node --check src/i18n/visibleText.js` passed.
- Exact-match Urdu/English round-trip checks passed for representative feature-page strings.
- ZIP archive integrity check passed.
- A full Vite production build was not run because dependencies could not be installed in this environment. Run `npm ci` and `npm run build` locally before merging.

## Expanded bilingual UI coverage (December 2026)

The reviewed phrase catalogue in `src/i18n/visibleText.js` now includes shared UI copy from the public/authentication pages, patient dashboard, cycle tracker, PCOS screening, pregnancy, diet and nutrition, exercise, medical reports, Gynae Assistant prompts and controls, doctor portal, admin portal, consultations, notifications, profile/settings, and the legal-page headings and policy statements that are rendered as separate text nodes.

`LocalizationDomBridge.jsx` keeps the original English text for each DOM text node/attribute. This avoids relying on reverse-translation collisions when switching back to English and handles React-rendered content added after page load. Newly written components should still use `useLanguage().t()` rather than depending on the bridge.

The bridge intentionally skips elements marked `data-no-translate`, editable fields, code, and scripts. Patient/doctor chat messages and Gynae Assistant conversation responses are marked `data-no-translate`: those are authored/generated conversation content, not interface labels, and must not be silently rewritten. User names, doctor-entered profile information, uploaded report source values, and user-authored education content also remain source data. Education articles should supply both English and Urdu fields; doctor-entered profile text needs explicit Urdu fields if it must appear in Urdu.

The phrase catalogue is exact-match by design. It translates reviewed, known application copy and selected API-generated notification templates; it does not claim to translate arbitrary free-form text, unseen backend strings, or all possible user content. A complete production localization pass still requires a runtime audit of every route with real account data, all 40 pregnancy-week records, all dietary/exercise recommendation records, every API validation/error path, and bilingual doctor/article content. The Vite production build should be run in the project environment after installing dependencies.

## Sidebar placement

All portal shells now use `direction: ltr` for the outer flex layout so the patient, doctor, and admin sidebars remain on the **left** in both languages. Urdu `direction: rtl` is applied to the content area and sidebar text only. The general and cycle-tracker `PageLayout` shells were also normalized to the shared `flora-shell` class; those pages previously inherited the document RTL direction directly and could reverse the sidebar position.


## Server-owned dynamic content and portal audit pass (December 2026)
- Added `src/i18n/visibleText.js` entries for API success messages, common validation messages, doctor/admin/chat/medical-report interface phrases, and additional assistant guidance.
- Added `src/components/common/LocalizationDomBridge.jsx` dictionary coverage for those phrases; it continues to restore original English text when English is selected.
- The server now uses the same reviewed Urdu phrase dictionary in `server/src/i18n/visibleTextUrdu.json`.
- The frontend sends `Accept-Language`; the server localizes the top-level API response message and exact known validation messages. It does not rewrite arbitrary `data` fields.
- The remaining doctor/admin/medical-report/assistant UI strings added in this pass include profile placeholders, consultation labels, notification actions, medical-report headings, and safety notices.

## Current audit status
A TypeScript JSX source scan found 1,381 unique candidate visible strings across the current frontend source. The dictionary now covers the reviewed additions in this pass, but 402 exact-match candidates still need review/translation. That count includes legal-policy paragraphs, fragments produced by JSX concatenation, dynamic labels, and unit/measurement tokens; it is an audit queue, not a count of 402 wholly untranslated screens. Do not describe the app as fully bilingual until those candidates are reviewed and every route is checked at runtime.
