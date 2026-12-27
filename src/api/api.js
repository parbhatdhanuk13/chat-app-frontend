import axios from "axios";
const SERVER_URL = import.meta.env.VITE_SERVER_URL;

const api = axios.create({
  baseURL: `${SERVER_URL}/api`,
  // baseURL: "/api",
  withCredentials: true,                
  headers: {
    "Content-Type": "application/json",
  },
});

// Optional: response interceptor — redirect to login on 401
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      // token missing/expired → go to login
      window.location.href = "/";
    }
    return Promise.reject(err);
  }
);

export default api;