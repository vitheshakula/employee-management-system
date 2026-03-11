import apiClient from "../api/axiosConfig";
import { LEAVE_ENDPOINTS } from "../api/endpoints";

export const leaveService = {
  applyLeave: async (data) => {
    try {
      const response = await apiClient.post(
        LEAVE_ENDPOINTS.APPLY,
        data
      );
      return response.data;
    } catch (error) {
      throw (
        error.response?.data?.message ||
        error.message ||
        "Failed to apply for leave"
      );
    }
  },

  getMyLeaves: async () => {
    try {
      const response = await apiClient.get(
        LEAVE_ENDPOINTS.GET_MY_LEAVES
      );
      return response.data;
    } catch (error) {
      throw (
        error.response?.data?.message ||
        error.message ||
        "Failed to fetch your leaves"
      );
    }
  },

  getTeamLeaves: async () => {
    try {
      const response = await apiClient.get(
        LEAVE_ENDPOINTS.GET_TEAM_LEAVES
      );
      return response.data;
    } catch (error) {
      throw (
        error.response?.data?.message ||
        error.message ||
        "Failed to fetch team leaves"
      );
    }
  },

  approveLeave: async (id) => {
    try {
      const response = await apiClient.put(
        LEAVE_ENDPOINTS.APPROVE(id)
      );
      return response.data;
    } catch (error) {
      throw (
        error.response?.data?.message ||
        error.message ||
        "Failed to approve leave"
      );
    }
  },

  rejectLeave: async (id) => {
    try {
      const response = await apiClient.put(
        LEAVE_ENDPOINTS.REJECT(id)
      );
      return response.data;
    } catch (error) {
      throw (
        error.response?.data?.message ||
        error.message ||
        "Failed to reject leave"
      );
    }
  },
};

export default leaveService;