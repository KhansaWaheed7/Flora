import api from "../api/axios";

export const getEducationCategories = async () => (await api.get("/education/categories")).data;
export const getEducationArticles = async (params = {}) => (await api.get("/education/articles", { params })).data;
export const getEducationArticle = async (identifier) => (await api.get(`/education/articles/${identifier}`)).data;
export const getAdminEducationArticles = async (params = {}) => (await api.get("/education/admin/articles", { params })).data;
export const createEducationArticle = async (formData) => (await api.post("/education/admin/articles", formData)).data;
export const updateEducationArticle = async (id, formData) => (await api.patch(`/education/admin/articles/${id}`, formData)).data;
export const deleteEducationArticle = async (id) => (await api.delete(`/education/admin/articles/${id}`)).data;

export const getEducationResources = async (params = {}) => (await api.get("/education/resources", { params })).data;
export const getAdminEducationResources = async (params = {}) => (await api.get("/education/admin/resources", { params })).data;
export const createEducationResource = async (data) => (await api.post("/education/admin/resources", data)).data;
export const updateEducationResource = async (id, data) => (await api.patch(`/education/admin/resources/${id}`, data)).data;
export const deleteEducationResource = async (id) => (await api.delete(`/education/admin/resources/${id}`)).data;
