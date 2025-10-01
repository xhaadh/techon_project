import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "https://employee-react.onrender.com/emp";

const API = axios.create({
  baseURL: API_BASE,
  headers: {
    "Content-Type": "application/json",
  },
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = token;
  }
  return config;
}, (error) => Promise.reject(error));

export default API;
