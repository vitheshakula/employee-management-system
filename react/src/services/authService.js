import apiClient from "../api/axiosConfig";
import { AUTH_ENDPOINTS } from "../api/endpoints";

export const authService = {
  register: async (email, password, name) => {
    try {
      const response = await apiClient.post(AUTH_ENDPOINTS.REGISTER, {
        email,
        password,
        name,
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  login: async (email, password) => {
    try {
      const response = await apiClient.post(AUTH_ENDPOINTS.LOGIN, {
        username: email, // Spring Security expects "username"
        password,
      });

      const { accessToken, refreshToken } = response.data;

      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("refreshToken", refreshToken);

      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  refresh: async (refreshToken) => {
    try {
      const response = await apiClient.post(AUTH_ENDPOINTS.REFRESH, {
        refreshToken,
      });

      const { accessToken, refreshToken: newRefreshToken } = response.data;

      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("refreshToken", newRefreshToken);

      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  logout: async () => {
    try {
      const refreshToken = localStorage.getItem("refreshToken");
      if (refreshToken) {
        await apiClient.post(AUTH_ENDPOINTS.LOGOUT, { refreshToken });
      }
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
    }
  },

  getCurrentUser: () => {
    const token = localStorage.getItem("accessToken");
    if (!token) return null;

    try {
      const parts = token.split(".");
      if (parts.length !== 3) return null;

      return JSON.parse(atob(parts[1]));
    } catch (error) {
      console.error("Error decoding token:", error);
      return null;
    }
  },

  isAuthenticated: () => {
    return !!localStorage.getItem("accessToken");
  },
};

export default authService;