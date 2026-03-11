import apiClient from "../api/axiosConfig";
import { EMPLOYEE_ENDPOINTS } from "../api/endpoints";

const employeeService = {

  // ===============================
  // GET ALL EMPLOYEES (PAGINATION + FILTER)
  // ===============================
  getEmployees: async (params = {}) => {
    try {
      const queryParams = {
        page: params.page ?? 0,
        size: params.size ?? 10,
        name: params.name,
        departmentId: params.departmentId,
        roleId: params.roleId,
        minSalary: params.minSalary,
        maxSalary: params.maxSalary,
        employmentStatus: params.employmentStatus,
        reportingManagerId: params.reportingManagerId,
      };

      // Remove empty params
      Object.keys(queryParams).forEach((key) => {
        if (
          queryParams[key] === null ||
          queryParams[key] === undefined ||
          queryParams[key] === ""
        ) {
          delete queryParams[key];
        }
      });

      const response = await apiClient.get(
        EMPLOYEE_ENDPOINTS.LIST,
        { params: queryParams }
      );

      /*
        Backend response structure:

        {
          success: true,
          data: {
            data: [employees],
            page,
            size,
            totalElements,
            totalPages,
            last
          }
        }
      */

      // ✅ Return inner PageResponseDTO directly
      return response.data.data;

    } catch (error) {
      throw (
        error.response?.data?.message ||
        error.message ||
        "Failed to fetch employees"
      );
    }
  },

  // ===============================
  // GET BY ID
  // ===============================
  getEmployeeById: async (id) => {
    try {
      const response = await apiClient.get(
        EMPLOYEE_ENDPOINTS.GET_DETAIL(id)
      );

      return response.data.data;

    } catch (error) {
      throw (
        error.response?.data?.message ||
        error.message ||
        "Failed to fetch employee"
      );
    }
  },

  // ===============================
  // CREATE
  // ===============================
  createEmployee: async (data) => {
    try {
      const response = await apiClient.post(
        EMPLOYEE_ENDPOINTS.CREATE,
        data
      );

      return response.data.data;

    } catch (error) {
      throw (
        error.response?.data?.message ||
        error.message ||
        "Failed to create employee"
      );
    }
  },

  // ===============================
  // UPDATE
  // ===============================
  updateEmployee: async (id, data) => {
    try {
      const response = await apiClient.put(
        EMPLOYEE_ENDPOINTS.UPDATE(id),
        data
      );

      return response.data.data;

    } catch (error) {
      throw (
        error.response?.data?.message ||
        error.message ||
        "Failed to update employee"
      );
    }
  },

  // ===============================
  // DELETE
  // ===============================
  deleteEmployee: async (id) => {
    try {
      const response = await apiClient.delete(
        EMPLOYEE_ENDPOINTS.DELETE(id)
      );

      return response.data;

    } catch (error) {
      throw (
        error.response?.data?.message ||
        error.message ||
        "Failed to delete employee"
      );
    }
  },

  // ===============================
  // GET MY TEAM
  // ===============================
  getMyTeam: async () => {
    try {
      const response = await apiClient.get(
        EMPLOYEE_ENDPOINTS.GET_MY_TEAM
      );

      return response.data.data;

    } catch (error) {
      throw (
        error.response?.data?.message ||
        error.message ||
        "Failed to fetch team"
      );
    }
  },
};

export default employeeService;