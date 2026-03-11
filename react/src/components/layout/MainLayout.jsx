import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import Sidebar from "./Sidebar";
import TopNavbar from "./TopNavbar";

/**
 * MainLayout
 * Provides consistent structure: Sidebar + TopNavbar + Content
 * - Sidebar: Fixed, toggles between w-64 and w-20
 * - TopNavbar: Fixed at top
 * - Content: Adjusts to sidebar width with proper margin-left and width
 */
const MainLayout = () => {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("sidebarOpen");
      return saved !== null ? JSON.parse(saved) : true;
    }
    return true;
  });

  // Listen for sidebar toggle events
  useEffect(() => {
    const handleSidebarToggle = () => {
      const saved = localStorage.getItem("sidebarOpen");
      if (saved !== null) {
        setSidebarOpen(JSON.parse(saved));
      }
    };

    // Custom event listener for sidebar toggle
    window.addEventListener("sidebarToggle", handleSidebarToggle);
    return () => window.removeEventListener("sidebarToggle", handleSidebarToggle);
  }, []);

  // Sidebar width: 16rem (256px) when open, 5rem (80px) when closed
  const sidebarWidth = sidebarOpen ? "16rem" : "5rem";

  return (
    <div className="flex min-h-screen w-full bg-neutral-950">
      <Sidebar userRoles={user?.roles || []} />

      {/* Main content area - adjusts based on sidebar width */}
      <div
        className="flex flex-col flex-1 min-h-screen transition-all duration-300 ease-in-out"
        style={{ marginLeft: sidebarWidth }}
      >
        <TopNavbar sidebarWidth={sidebarWidth} />

        <main className="flex-1 overflow-y-auto bg-neutral-950 mt-16">
          <div className="px-6 md:px-8 lg:px-10 py-8 w-full h-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;