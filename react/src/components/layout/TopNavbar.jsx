import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

/**
 * TopNavbar
 * Fixed header with user menu dropdown
 * - Background: neutral-900
 * - Border: neutral-800
 * - Adjusts width based on sidebar state
 * - Typography: text-sm font-medium text-neutral-50
 */
const TopNavbar = ({ sidebarWidth = "16rem" }) => {
  const navigate = useNavigate();
  const { logout, user } = useAuth();
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  const userName = user?.username || "User";

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header
      className="fixed top-0 right-0 h-16 bg-neutral-900 border-b border-neutral-800 z-30 transition-all duration-300"
      style={{ left: sidebarWidth, width: `calc(100% - ${sidebarWidth})` }}
    >
      <div className="h-full px-6 flex items-center justify-between">
        {/* Left Section */}
        <h1 className="text-sm font-medium tracking-tight text-neutral-50">
          Employee Management
        </h1>

        {/* Right Section - User Menu */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setShowDropdown((prev) => !prev)}
            className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-neutral-800 transition-colors"
            aria-label="User menu"
            aria-expanded={showDropdown}
          >
            <div className="w-8 h-8 bg-neutral-700 rounded-full flex items-center justify-center text-neutral-50 text-xs font-bold">
              {userName.charAt(0).toUpperCase()}
            </div>
            <span className="text-sm font-medium text-neutral-50">
              {userName}
            </span>
            <span className="text-neutral-400 text-xs">▼</span>
          </button>

          {showDropdown && (
            <div
              className="absolute right-0 mt-2 w-52 bg-neutral-800 border border-neutral-700 rounded-xl shadow-lg py-2 z-50"
              role="menu"
            >
              <button
                onClick={() => {
                  navigate("/profile");
                  setShowDropdown(false);
                }}
                className="w-full text-left px-4 py-2.5 text-sm text-neutral-50 hover:bg-neutral-700 transition-colors rounded-lg mx-2 px-2"
                role="menuitem"
              >
                👤 Profile Settings
              </button>

              <div className="border-t border-neutral-700 my-2" />

              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2.5 text-sm text-red-400 hover:bg-red-900/20 transition-colors rounded-lg mx-2 px-2"
                role="menuitem"
              >
                🚪 Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default TopNavbar;