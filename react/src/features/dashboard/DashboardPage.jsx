import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Card,
  Loader,
  Badge,
  Button,
} from "../../components/ui";
import {
  PageHeader,
  Section,
  ContentWrapper,
} from "../../components/layout";
import dashboardService from "../../services/dashboardService";

const DashboardPage = () => {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await dashboardService.getDashboard();
        setDashboard(response?.data || response);
      } catch (err) {
        console.error("Dashboard fetch failed:", err);
        setError("Failed to load dashboard data.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const StatCard = ({ label, value, icon }) => (
    <Card variant="default">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-neutral-400 mb-2">{label}</p>
          <p className="text-3xl font-bold text-neutral-50">
            {value?.toLocaleString?.() ?? 0}
          </p>
        </div>
        <span className="text-3xl flex-shrink-0">{icon}</span>
      </div>
    </Card>
  );

  if (loading) {
    return (
      <ContentWrapper>
        <div className="flex items-center justify-center h-96">
          <Loader size="lg" />
        </div>
      </ContentWrapper>
    );
  }

  if (error) {
    return (
      <ContentWrapper>
        <Card className="text-center py-12">
          <p className="text-red-400">{error}</p>
        </Card>
      </ContentWrapper>
    );
  }

  return (
    <ContentWrapper>
      <div className="space-y-8">
        {/* Page Header */}
        <PageHeader
          title="Dashboard"
          description="Welcome back! Here's your overview."
        />

        {/* Stats Grid */}
        <Section title="Key Metrics">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              label="Total Employees"
              value={dashboard?.totalEmployees}
              icon="👥"
            />
            <StatCard
              label="Departments"
              value={dashboard?.totalDepartments}
              icon="🏢"
            />
            <StatCard
              label="My Team"
              value={dashboard?.myTeamCount}
              icon="👨‍💼"
            />
            <StatCard
              label="Pending Leaves"
              value={dashboard?.totalPendingLeaves}
              icon="📅"
            />
          </div>
        </Section>

        {/* Pending Leaves Alert */}
        <Section title="Pending Leaves">
          <Card variant="default">
            <div className="flex items-start justify-between gap-6">
              <div>
                <h3 className="text-base font-semibold text-neutral-50 mb-1">
                  Your Pending Leaves
                </h3>
                <p className="text-sm text-neutral-400">
                  Leave requests awaiting approval
                </p>
              </div>
              <div className="text-4xl font-bold text-neutral-50 flex-shrink-0">
                {dashboard?.myPendingLeaves ?? 0}
              </div>
            </div>

            {dashboard?.myPendingLeaves > 0 && (
              <div className="mt-4 p-4 bg-red-900/20 border border-red-800/30 rounded-xl text-red-300 text-sm">
                📌 You have {dashboard.myPendingLeaves} pending leave request
                {dashboard.myPendingLeaves !== 1 ? "s" : ""}
              </div>
            )}
          </Card>
        </Section>

        {/* Quick Links */}
        <Card variant="default">
            <h3 className="text-base font-semibold text-neutral-50 mb-4">
              Quick Links
            </h3>
            <div className="space-y-2">
              <Link
                to="/employees"
                className="flex items-center gap-2 w-full p-3 rounded-xl bg-neutral-700/30 hover:bg-neutral-700/50 text-neutral-50 transition-colors text-sm font-medium"
              >
                👥 View All Employees
              </Link>

              <Link
                to="/leaves"
                className="flex items-center gap-2 w-full p-3 rounded-xl bg-neutral-700/30 hover:bg-neutral-700/50 text-neutral-50 transition-colors text-sm font-medium"
              >
                📅 Manage Leaves
              </Link>

              <Link
                to="/team"
                className="flex items-center gap-2 w-full p-3 rounded-xl bg-neutral-700/30 hover:bg-neutral-700/50 text-neutral-50 transition-colors text-sm font-medium"
              >
                👨‍💼 View My Team
              </Link>
            </div>
          </Card>
      </div>
    </ContentWrapper>
  );
};

export default DashboardPage;