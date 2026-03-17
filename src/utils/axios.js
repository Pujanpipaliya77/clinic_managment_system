import axios from "axios";
import { getToken } from "./storage";

const api = axios.create({
  baseURL: "https://cmsback.sampaarsh.cloud",
});

api.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;