import axios, { AxiosInstance, AxiosError } from "axios";

// Base API configuration
const baseURL = process.env.NEXT_PUBLIC_API_URL || "/api";

export const apiClient: AxiosInstance = axios.create({
  baseURL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

apiClient.interceptors.request.use(
  (config) => {
    // Add custom tracking headers or auth if needed in the future
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const errorMsg =
      (error.response?.data as { message?: string })?.message ||
      error.message ||
      "Sunucu ile iletişim kurulurken bir hata oluştu.";
    console.error("[API Error]:", errorMsg);
    return Promise.reject(new Error(errorMsg));
  }
);
