import api from "../api/axios";

const unwrap = (response) => response?.data?.data ?? response?.data ?? {};

export async function getDietaryCategories() {
  const response = await api.get("/dietary/categories");
  return unwrap(response).categories ?? [];
}

export async function getDietaryRecommendations(category, trimester) {
  const params = { category };
  if (category === "pregnancy" && trimester) params.trimester = trimester;
  const response = await api.get("/dietary/recommendations", { params });
  return unwrap(response).recommendations ?? [];
}

export async function getDailyDietarySummary(date) {
  const response = await api.get("/dietary/summary/daily", { params: date ? { date } : {} });
  return unwrap(response).summary ?? null;
}

export async function getWeeklyDietarySummary(date) {
  const response = await api.get("/dietary/summary/weekly", { params: date ? { date } : {} });
  return unwrap(response).summary ?? null;
}

export async function getDietaryFoodLogs(date) {
  // Food-log range endpoints use timestamps. Convert Pakistan-local midnight
  // to UTC so the log list matches the Asia/Karachi summary endpoints.
  const start = new Date(`${date}T00:00:00+05:00`);
  const end = new Date(start.getTime() + 24 * 60 * 60 * 1000 - 1);
  const response = await api.get("/dietary/food-logs", {
    params: { from: start.toISOString(), to: end.toISOString() },
  });
  return unwrap(response).foodLogs ?? [];
}

export async function createDietaryFoodLog(payload) {
  const response = await api.post("/dietary/food-logs", payload);
  return unwrap(response).foodLog;
}

export async function deleteDietaryFoodLog(id) {
  const response = await api.delete(`/dietary/food-logs/${id}`);
  return unwrap(response);
}


export async function getPersonalizedDietaryRecommendations() {
  const response = await api.get("/dietary/recommendations/personalized");
  return unwrap(response);
}

export async function getGeneralDietaryProgress() {
  const response = await api.get("/dietary/general-progress");
  return unwrap(response).progress ?? [];
}

export async function saveGeneralDietaryProgress(payload) {
  const response = await api.post("/dietary/general-progress", payload);
  return unwrap(response).progress;
}

export async function getPregnancyDietaryProgress() {
  // Keep using the existing pregnancy progress records so older saved entries remain visible.
  const response = await api.get("/dietary/progress");
  return { progress: unwrap(response).progress ?? [] };
}

export async function savePregnancyDietaryProgress(payload) {
  const response = await api.post("/dietary/progress", payload);
  return unwrap(response).progress;
}
