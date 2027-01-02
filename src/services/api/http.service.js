import axios from "axios";
import environment from "../../environment";
import { getCookie } from "../../helpers/cookies";
import { getLocalStorage } from "../../helpers/local-storage";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || environment.API_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  const token = getCookie(environment.TOKEN_KEY);
  const language = getLocalStorage(environment.lang) || "en";

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  config.headers["Accept-Language"] = language;

  return config;
});

export default apiClient;
