import apiClient from "../api/axiosConfig";
import { DASHBOARD_ENDPOINTS } from "../api/endpoints";

/**
 * Dashboard Service
 * Handles dashboard statistics and analytics
 */

export const dashboardService = {
  /**
   * Get dashboard data
   * @returns {object} DashboardResponseDTO
   */
  getDashboard: async () => {
    try {
      const response = await apiClient.get(
        DASHBOARD_ENDPOINTS.GET_DASHBOARD
      );
      return response.data;
    } catch (error) {
      throw (
        error.response?.data?.message ||
        error.message ||
        "Failed to fetch dashboard data"
      );
    }
  },
};

export default dashboardService;