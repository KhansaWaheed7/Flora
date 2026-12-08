import api from "../api/axios";

const unwrap = (response) => {
  const payload = response?.data;
  return payload?.data ?? payload;
};

export const getExerciseLibrary = async (category = "all") => {
  const response = await api.get("/exercise/library", { params: { category } });
  return unwrap(response);
};

export const saveExerciseSession = async (payload) => {
  const response = await api.post("/exercise/sessions", payload);
  return unwrap(response);
};

export const getExerciseSessions = async () => {
  const response = await api.get("/exercise/sessions");
  return unwrap(response);
};
