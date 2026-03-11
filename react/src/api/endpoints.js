// Auth endpoints
export const AUTH_ENDPOINTS = {
  LOGIN: '/v1/auth/login',
  REGISTER: '/v1/auth/register',
  REFRESH: '/v1/auth/refresh',
  LOGOUT: '/v1/auth/logout',
};

// Employee endpoints
export const EMPLOYEE_ENDPOINTS = {
  LIST: '/employees',
  CREATE: '/employees',
  GET_DETAIL: (id) => `/employees/${id}`,
  UPDATE: (id) => `/employees/${id}`,
  DELETE: (id) => `/employees/${id}`,
  GET_MY_TEAM: '/employees/team',
};

// Leave endpoints
export const LEAVE_ENDPOINTS = {
  APPLY: '/leave',
  GET_MY_LEAVES: '/leave/my',
  GET_TEAM_LEAVES: '/leave/team',
  APPROVE: (id) => `/leave/${id}/approve`,
  REJECT: (id) => `/leave/${id}/reject`,
};

// Dashboard endpoints
export const DASHBOARD_ENDPOINTS = {
  GET_DASHBOARD: '/dashboard',
};

// Role endpoints
export const ROLE_ENDPOINTS = {
  LIST: '/roles',
  CREATE: '/roles',
};

// Department endpoints
export const DEPARTMENT_ENDPOINTS = {
  LIST: '/departments',
  CREATE: '/departments',
};
