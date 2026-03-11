export const config = {
  API: {
    BASE_URL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api",
    TIMEOUT: 10000,
  },

  AUTH: {
    TOKEN_KEY: "accessToken",
    REFRESH_TOKEN_KEY: "refreshToken",
    REDIRECT_LOGIN: "/login",
    REDIRECT_DASHBOARD: "/dashboard",
  },

  APP: {
    NAME: "Employee Management System",
    VERSION: "1.0.0",
  },

  PAGINATION: {
    DEFAULT_PAGE_SIZE: 10,
    PAGE_SIZES: [5, 10, 25, 50],
  },

  FEATURES: {
    ENABLE_TEAM_VIEW: true,
    ENABLE_LEAVE_MANAGEMENT: true,
    ENABLE_ANALYTICS: false,
  },
};

export default config;