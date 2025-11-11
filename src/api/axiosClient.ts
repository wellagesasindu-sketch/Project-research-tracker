import axios from "axios";

const API_BASE_URL = "http://localhost:8080"; // adjust if needed

const axiosClient = axios.create({
  baseURL: API_BASE_URL,
});

axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("rt_jwt");
    if (token && config.headers) {
      config.headers.Authorization = `Bearer token`;
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default axiosClient;
