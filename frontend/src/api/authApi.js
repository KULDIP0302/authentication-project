// Import the configured Axios instance
import api from "./axiosInstance.js";

// Register a new user
export const registerApi = async (data) => {
  const response = await api.post("/register", data);
  return response.data;
};

// Login an existing user
export const loginApi = async (data) => {
  const response = await api.post("/login", data);
  return response.data;
};

// Get the authenticated user's profile
export const profileApi = async (token) => {
  const response = await api.get("/profile", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// Get the user dashboard
export const dashboardApi = async (token) => {
  const response = await api.get("/dashboard", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// Get the admin dashboard
export const adminApi = async (token) => {
  const response = await api.get("/admin", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// Get the artist dashboard
export const artistApi = async (token) => {
  const response = await api.get("/artist", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// Generate a new access token
export const refreshApi = async () => {
  const response = await api.post("/refresh");
  return response.data;
};

// Logout the current user
export const logoutApi = async () => {
  const response = await api.post("/logout");
  return response.data;
};
