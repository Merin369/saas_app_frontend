import axios from "axios";

// Automatically detect environment
const BASE_URL =
  process.env.NODE_ENV === "production"
    ? import.meta.env.VITE_API_URL || "/api"
    : "http://localhost:5000/api";

// Check whether to disable auth (from .env or localStorage flag)
const DISABLE_AUTH =
  import.meta.env.VITE_DISABLE_AUTH === "true" ||
  localStorage.getItem("DISABLE_AUTH") === "true";

const API = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
});

// ✅ Attach JWT only when auth is enabled
if (!DISABLE_AUTH) {
  API.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem("token");
      if (token) config.headers.Authorization = `Bearer ${token}`;
      return config;
    },
    (error) => Promise.reject(error)
  );

  // ✅ Handle token expiry
  API.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        console.warn("⚠️ Session expired — logging out user");
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.location.href = "/login";
      }
      return Promise.reject(error);
    }
  );
} else {
  console.warn("⚠️ Auth disabled — requests sent without Authorization header");
}

export default API;
