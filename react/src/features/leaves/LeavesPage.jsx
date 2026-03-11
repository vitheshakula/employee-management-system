import React, { useState, useEffect } from "react";
import { Button, Card, Input, Badge, Loader } from "../../components/ui";
import {
  PageHeader,
  ContentWrapper,
  Section,
} from "../../components/layout";
import leaveService from "../../services/leaveService";
import { useAuth } from "../../hooks/useAuth";

const LeavesPage = () => {
  const { user } = useAuth();

  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showApplyForm, setShowApplyForm] = useState(false);
  const [activeTab, setActiveTab] = useState("my");

  const [formData, setFormData] = useState({
    startDate: "",
    endDate: "",
    reason: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);

  const canSeeTeamLeaves =
    user?.roles?.includes("MANAGER") ||
    user?.roles?.includes("TEAM_LEAD");

  const fetchLeaves = async () => {
    setLoading(true);
    setError(null);
    try {
      const response =
        activeTab === "my"
          ? await leaveService.getMyLeaves()
          : await leaveService.getTeamLeaves();
      setLeaves(response.data);
    } catch (error) {
      console.error("Failed to fetch leaves:", error);
      setError("Failed to load leaves");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, [activeTab]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmitLeave = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setMessage(null);

    try {
      await leaveService.applyLeave(formData);

      setMessage("Leave applied successfully");
      setFormData({ startDate: "", endDate: "", reason: "" });
      setShowApplyForm(false);
      fetchLeaves();
    } catch (error) {
      console.error("Failed to apply leave:", error);
      setError("Failed to apply leave");
    } finally {
      setSubmitting(false);
    }
  };

  const getStatusBadge = (status) => {
    const statusMap = {
      PENDING: { variant: "neutral", label: "Pending" },
      APPROVED: { variant: "primary", label: "Approved" },
      REJECTED: { variant: "danger", label: "Rejected" },
    };

    const statusInfo = statusMap[status] || {
      variant: "neutral",
      label: status,
    };

    return <Badge variant={statusInfo.variant} size="sm">{statusInfo.label}</Badge>;
  };

  return (
    <ContentWrapper>
      <div className="space-y-8">
        {/* Page Header */}
        <PageHeader
          title="Leaves"
          description="Manage and track your leave requests"
          action={
            <Button
              variant="primary"
              size="md"
              onClick={() => setShowApplyForm(!showApplyForm)}
            >
              {showApplyForm ? "Cancel" : "+ Apply Leave"}
            </Button>
          }
        />

        {/* Error Alert */}
        {error && (
          <Card className="text-left py-4 border-red-900/30">
            <div className="flex items-start gap-3 text-red-400">
              <span className="flex-shrink-0">⚠️</span>
              <p className="text-sm font-medium">{error}</p>
            </div>
          </Card>
        )}

        {/* Success Message */}
        {message && (
          <Card className="text-left py-4 border-green-900/30">
            <div className="flex items-start gap-3 text-green-400">
              <span className="flex-shrink-0">✓</span>
              <p className="text-sm font-medium">{message}</p>
            </div>
          </Card>
        )}

        {/* Apply Leave Form */}
        {showApplyForm && (
          <Section title="Apply for Leave">
            <Card variant="default">
              <form onSubmit={handleSubmitLeave} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input
                    id="startDate"
                    label="Start Date"
                    type="date"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleInputChange}
                    required
                  />

                  <Input
                    id="endDate"
                    label="End Date"
                    type="date"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="reason" className="block text-sm font-medium text-neutral-50 mb-2">
                    Reason
                    <span className="text-red-400 ml-1">*</span>
                  </label>
                  <textarea
                    id="reason"
                    name="reason"
                    value={formData.reason}
                    onChange={handleInputChange}
                    placeholder="Provide a reason for your leave request..."
                    required
                    rows="4"
                    className="w-full px-4 py-2.5 bg-neutral-900 border border-neutral-700 text-neutral-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-neutral-950 focus:ring-neutral-50 placeholder:text-neutral-400"
                  />
                </div>

                <div className="flex gap-3 pt-4 border-t border-neutral-800">
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    loading={submitting}
                    disabled={submitting}
                  >
                    Submit Application
                  </Button>

                  <Button
                    type="button"
                    variant="secondary"
                    size="md"
                    onClick={() => setShowApplyForm(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </Card>
          </Section>
        )}

        {/* Tabs */}
        <div className="flex gap-6 border-b border-neutral-800 pt-4">
          <button
            onClick={() => setActiveTab("my")}
            className={`px-0 py-3 font-medium text-sm border-b-2 transition-colors ${
              activeTab === "my"
                ? "border-neutral-50 text-neutral-50"
                : "border-transparent text-neutral-400 hover:text-neutral-50"
            }`}
          >
            My Leaves
          </button>

          {canSeeTeamLeaves && (
            <button
              onClick={() => setActiveTab("team")}
              className={`px-0 py-3 font-medium text-sm border-b-2 transition-colors ${
                activeTab === "team"
                  ? "border-neutral-50 text-neutral-50"
                  : "border-transparent text-neutral-400 hover:text-neutral-50"
              }`}
            >
              Team Leaves
            </button>
          )}
        </div>

        {/* Leaves List */}
        <Section>
          {loading ? (
            <div className="flex justify-center py-12">
              <Loader size="lg" />
            </div>
          ) : leaves && leaves.length > 0 ? (
            <div className="space-y-3">
              {leaves.map((leave) => (
                <Card key={leave.id} variant="compact" hover>
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-4 md:gap-6">
                    <div>
                      <p className="text-xs font-semibold text-neutral-400 uppercase mb-1">
                        Employee
                      </p>
                      <p className="text-neutral-50 font-medium">
                        {leave.employeeName}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-neutral-400 uppercase mb-1">
                        Period
                      </p>
                      <p className="text-neutral-50 text-sm">
                        {new Date(leave.startDate).toLocaleDateString()} —{" "}
                        {new Date(leave.endDate).toLocaleDateString()}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-neutral-400 uppercase mb-1">
                        Reason
                      </p>
                      <p className="text-neutral-400 text-sm truncate">
                        {leave.reason || "—"}
                      </p>
                    </div>

                    <div className="flex items-end">
                      {getStatusBadge(leave.status)}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="text-center py-12">
              <div className="text-neutral-400">
                {activeTab === "my"
                  ? "No leave requests yet"
                  : "No team leave requests"}
              </div>
            </Card>
          )}
        </Section>
      </div>
    </ContentWrapper>
  );
};

export default LeavesPage;