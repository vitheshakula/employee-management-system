// Utility functions

export const formatCurrency = (amount) => {
  if (amount == null) return "$0.00";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
};

export const formatDate = (date) => {
  if (!date) return "-";
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

export const formatDateTime = (date) => {
  if (!date) return "-";
  return new Date(date).toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const daysBetween = (startDate, endDate) => {
  if (!startDate || !endDate) return 0;
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffTime = Math.abs(end - start);
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
};

export const getInitials = (name) => {
  if (!name) return "U";
  return name
    .split(" ")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase())
    .join("")
    .slice(0, 2);
};

export const truncate = (text, length = 50) => {
  if (!text) return "";
  if (text.length <= length) return text;
  return text.slice(0, length) + "...";
};

// 🔥 Updated to match your blue/red-only design system
export const getStatusColorClass = (status) => {
  const statusColors = {
    ACTIVE: "bg-blue-500/20 text-blue-300",
    INACTIVE: "bg-obsidian-700 text-gray-400",
    ON_LEAVE: "bg-obsidian-700 text-gray-300",
    TERMINATED: "bg-red-600/20 text-red-300",
    PENDING: "bg-obsidian-700 text-gray-300",
    APPROVED: "bg-blue-500/20 text-blue-300",
    REJECTED: "bg-red-600/20 text-red-300",
  };

  return statusColors[status] || "bg-obsidian-700 text-gray-400";
};

export const getErrorMessage = (error) => {
  if (typeof error === "string") return error;
  if (error?.response?.data?.message) return error.response.data.message;
  if (error?.message) return error.message;
  return "An error occurred. Please try again.";
};

export const debounce = (func, delay) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

export const hasRole = (userRoles, requiredRoles) => {
  if (!Array.isArray(userRoles)) return false;
  if (!Array.isArray(requiredRoles)) return false;
  return requiredRoles.some((role) => userRoles.includes(role));
};