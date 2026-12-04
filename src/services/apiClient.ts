import axios from "axios";

export const apiClient = axios.create({
  baseURL: "",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error?.response?.data?.error ||
      error?.message ||
      "Request failed. Please try again.";
    return Promise.reject(new Error(message));
  }
);
