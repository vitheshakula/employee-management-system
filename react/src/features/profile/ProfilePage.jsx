import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Card, Input } from "../../components/ui";
import {
  PageHeader,
  ContentWrapper,
  Section,
} from "../../components/layout";
import { useAuth } from "../../hooks/useAuth";
import apiClient from "../../api/axiosConfig";

const ProfilePage = () => {
  const navigate = useNavigate();
  const { user, logout, passwordChangeRequired } = useAuth();

  const [profileData] = useState({
    email: user?.email || "",
    username: user?.username || "",
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  const handleChangePassword = async () => {
    setError(null);
    setMessage(null);

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setError("New passwords do not match");
      return;
    }

    try {
      setLoading(true);
      await apiClient.post("/api/v1/auth/change-password", {
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword,
      });

      localStorage.removeItem("passwordChangeRequired");

      setMessage("Password changed successfully");
      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      if (passwordChangeRequired) {
        setTimeout(() => {
          navigate("/dashboard");
        }, 2000);
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to change password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <ContentWrapper>
      <div className="space-y-8">
        {/* Page Header */}
        <PageHeader
          title="Profile Settings"
          description="Manage your account and preferences"
        />

        {/* Password Change Required Alert */}
        {passwordChangeRequired && (
          <Section>
            <Card variant="default" className="border-yellow-800/30 bg-yellow-900/10">
              <div className="flex gap-4">
                <span className="text-2xl flex-shrink-0">⚠️</span>
                <div>
                  <h3 className="text-base font-semibold text-yellow-300 mb-1">
                    Password Change Required
                  </h3>
                  <p className="text-yellow-200/80 text-sm">
                    You must change your password before accessing other features. This is required for your first login.
                  </p>
                </div>
              </div>
            </Card>
          </Section>
        )}

        {/* Profile Information */}
        <Section title="Account Information">
          <Card variant="default">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Email"
                value={profileData.email}
                disabled
              />
              <Input
                label="Username"
                value={profileData.username}
                disabled
              />
            </div>
          </Card>
        </Section>

        {/* Change Password */}
        <Section title="Change Password">
          <Card variant="default">
            <form onSubmit={(e) => { e.preventDefault(); handleChangePassword(); }} className="space-y-6">
              <Input
                id="currentPassword"
                label="Current Password"
                type="password"
                value={passwordData.currentPassword}
                onChange={(e) =>
                  setPasswordData({
                    ...passwordData,
                    currentPassword: e.target.value,
                  })
                }
                required
              />

              <Input
                id="newPassword"
                label="New Password"
                type="password"
                value={passwordData.newPassword}
                onChange={(e) =>
                  setPasswordData({
                    ...passwordData,
                    newPassword: e.target.value,
                  })
                }
                required
              />

              <Input
                id="confirmPassword"
                label="Confirm New Password"
                type="password"
                value={passwordData.confirmPassword}
                onChange={(e) =>
                  setPasswordData({
                    ...passwordData,
                    confirmPassword: e.target.value,
                  })
                }
                required
              />

              {error && (
                <div className="p-4 bg-red-900/20 border border-red-800/30 rounded-xl text-red-300 text-sm flex items-start gap-3">
                  <span>⚠️</span>
                  <p>{error}</p>
                </div>
              )}

              {message && (
                <div className="p-4 bg-green-900/20 border border-green-800/30 rounded-xl text-green-300 text-sm flex items-start gap-3">
                  <span>✓</span>
                  <p>{message}</p>
                </div>
              )}

              <div className="flex gap-3 pt-4 border-t border-neutral-800">
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  disabled={loading}
                  loading={loading}
                >
                  Change Password
                </Button>
              </div>
            </form>
          </Card>
        </Section>

        {/* Session Management */}
        <Section title="Session Management">
          <Card variant="default">
            <div className="flex flex-col gap-3">
              <p className="text-sm text-neutral-400 mb-2">
                Manage your account session and logout.
              </p>
              <div className="flex gap-3 flex-wrap">
                <Button
                  variant="danger"
                  size="md"
                  onClick={handleLogout}
                >
                  Logout
                </Button>

                <Button
                  variant="secondary"
                  size="md"
                  onClick={() => navigate("/dashboard")}
                >
                  Back to Dashboard
                </Button>
              </div>
            </div>
          </Card>
        </Section>
      </div>
    </ContentWrapper>
  );
};

export default ProfilePage;