FLORA – DIET & NUTRITION FRONTEND (STEP 4)

What is included
- New Diet & Nutrition page at /diet-nutrition
- Existing Flora PageLayout, sidebar, header, colours and typography reused
- Dietary category and recommendation API integration
- Pregnancy trimester selector
- Add food logs with meal type, multiple food items, portions, date/time and notes
- Daily summary and weekly Monday–Sunday summary
- Daily food-log history grouped by breakfast, lunch, dinner and snack
- Delete food log action
- Loading, empty, error and refresh states
- Pakistan-local date handling for daily/weekly summaries and food-log date ranges

Installation
1. Make a backup of your current client/src folder.
2. Extract this ZIP in your existing client project root.
3. Replace the existing src folder with the src folder from this ZIP.
4. Do NOT replace package.json, .env, node_modules or other project-root files.
5. Start the backend and frontend as you normally do.

Backend
This frontend expects the dietary routes from the supplied Step 3 backend ZIP:
- GET    /api/v1/dietary/categories
- GET    /api/v1/dietary/recommendations?category=general
- GET    /api/v1/dietary/recommendations?category=pregnancy&trimester=1
- GET    /api/v1/dietary/summary/daily?date=YYYY-MM-DD
- GET    /api/v1/dietary/summary/weekly?date=YYYY-MM-DD
- GET    /api/v1/dietary/food-logs?from=<UTC ISO>&to=<UTC ISO>
- POST   /api/v1/dietary/food-logs
- DELETE /api/v1/dietary/food-logs/:id

Authentication
Requests use the existing src/api/axios.js instance, which attaches Flora's access token automatically.
The page is protected by the existing ProtectedRoute.

Important
- The summaries show food-logging activity only. No calories or nutrient values are fabricated.
- Recommendations are educational, not personalized medical prescriptions.
- The ZIP you supplied contained the src folder only (no package.json), so the edited ZIP preserves that structure.
- JSX/JavaScript syntax checks passed. A full Vite production build could not be run because package.json and node_modules were not included in the supplied frontend ZIP.
