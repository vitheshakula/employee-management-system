import { createContext, useState, useCallback, useEffect } from "react";
import authService from "../services/authService";

export const AuthContext = createContext();

// Decode JWT safely
function parseJwt(token) {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(window.atob(base64));
  } catch (e) {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [passwordChangeRequired, setPasswordChangeRequired] = useState(false);

  // Restore session on app start
  useEffect(() => {
    const accessToken = localStorage.getItem("accessToken");
    const changeRequired = localStorage.getItem("passwordChangeRequired");

    if (!accessToken) return;

    const decoded = parseJwt(accessToken);

    if (!decoded) {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("passwordChangeRequired");
      return;
    }

    let roles = [];

    if (decoded.roles) {
      roles = decoded.roles;
    } else if (decoded.authorities) {
      roles = decoded.authorities;
    }

    roles = roles.map((r) => r.replace("ROLE_", ""));

    setUser({
      email: decoded.sub,
      username: decoded.sub,
      roles,
    });

    setPasswordChangeRequired(changeRequired === "true");
  }, []);

  const login = useCallback(async (email, password) => {
    try {
      const response = await authService.login(email, password);
      const { accessToken, refreshToken, passwordChangeRequired: needsChange } = response;

      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("refreshToken", refreshToken);
      localStorage.setItem("passwordChangeRequired", needsChange === true);

      const decoded = parseJwt(accessToken);

      if (!decoded) {
        throw new Error("Invalid token received");
      }

      let roles = [];

      if (decoded.roles) {
        roles = decoded.roles;
      } else if (decoded.authorities) {
        roles = decoded.authorities;
      }

      roles = roles.map((r) => r.replace("ROLE_", ""));

      setUser({
        email: decoded.sub,
        username: decoded.sub,
        roles,
      });

      setPasswordChangeRequired(needsChange === true);

      return { success: true, passwordChangeRequired: needsChange === true };
    } catch (err) {
      const message =
        err.response?.data?.message || "Invalid email or password";
      return { success: false, message };
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await authService.logout();
    } catch (err) {
      console.error("Logout error:", err);
    } finally {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("passwordChangeRequired");
      setUser(null);
      setPasswordChangeRequired(false);
    }
  }, []);

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        passwordChangeRequired,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}