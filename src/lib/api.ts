import axios from "axios";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "https://team-excellent-website-backend.vercel.app/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("adminToken");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (typeof window !== "undefined" && error.response?.status === 401) {
      localStorage.removeItem("adminToken");
      window.dispatchEvent(new Event("forceLogout"));
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (credentials: { email: string; password: string }) =>
    api.post("/admin/loginAdmin", credentials),
  createAdmin: (adminData: Record<string, unknown>) =>
    api.post("/admin/registerAdmin", adminData),
};

export const marksAPI = {
  create: (data: Record<string, unknown>) => api.post("/marks/addMarks", data),
  getAll: () => api.get("/marks/getAllMarks"),
  getOne: (data: Record<string, unknown>) =>
    api.post("/marks/getStudentMarks", data),
  update: (id: string, data: Record<string, unknown>) =>
    api.put(`/marks/updateMarks/${id}`, data),
  delete: (id: string) => api.delete(`/marks/deleteMarks/${id}`),
};

export default api;
