/**
 * Menu Configuration - Role-based menu items
 * Defines which menu items are visible for which roles
 */

const menuConfig = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    path: '/dashboard',
    icon: '📊',
    allowedRoles: ['EMPLOYEE', 'TEAM_LEAD', 'MANAGER', 'HR', 'HR_MANAGER', 'ADMIN'],
  },
  {
    id: 'employees',
    label: 'Employees',
    path: '/employees',
    icon: '👥',
    allowedRoles: ['EMPLOYEE', 'TEAM_LEAD', 'MANAGER', 'HR', 'HR_MANAGER', 'ADMIN'],
  },
  {
    id: 'team',
    label: 'My Team',
    path: '/team',
    icon: '👨‍💼',
    allowedRoles: ['TEAM_LEAD', 'MANAGER'],
  },
  {
    id: 'leaves',
    label: 'Leaves',
    path: '/leaves',
    icon: '📅',
    allowedRoles: ['EMPLOYEE', 'TEAM_LEAD', 'MANAGER', 'HR', 'HR_MANAGER', 'ADMIN'],
  },
  {
    id: 'profile',
    label: 'Profile',
    path: '/profile',
    icon: '⚙️',
    allowedRoles: ['EMPLOYEE', 'TEAM_LEAD', 'MANAGER', 'HR', 'HR_MANAGER', 'ADMIN'],
  },
];

/**
 * Filter menu items based on user roles
 * @param {string[]} userRoles - Array of user roles
 * @returns {object[]} Filtered menu items
 */
export const getMenuItemsForUser = (userRoles) => {
  if (!userRoles || userRoles.length === 0) {
    return [];
  }

  return menuConfig.filter((item) =>
    item.allowedRoles.some((role) => userRoles.includes(role))
  );
};

export default menuConfig;
