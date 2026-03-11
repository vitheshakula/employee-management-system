import React, { useState, useEffect } from "react";
import { Card, Badge, Loader } from "../../components/ui";
import {
  PageHeader,
  ContentWrapper,
  Section,
} from "../../components/layout";
import employeeService from "../../services/employeeService";
import { useAuth } from "../../hooks/useAuth";

const TeamPage = () => {
  const { user } = useAuth();
  const [team, setTeam] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTeam = async () => {
      setLoading(true);
      try {
        const response = await employeeService.getMyTeam();
        setTeam(response.data);
      } catch (err) {
        console.error("Failed to fetch team:", err);
        setError("Failed to load team data");
      } finally {
        setLoading(false);
      }
    };

    const canViewTeam =
      user?.roles?.includes("MANAGER") ||
      user?.roles?.includes("TEAM_LEAD");

    if (canViewTeam) {
      fetchTeam();
    } else {
      setError("You do not have permission to view this page");
      setLoading(false);
    }
  }, [user]);

  const getStatusBadge = (status) => {
    const statusMap = {
      ACTIVE: { variant: "primary", label: "Active" },
      INACTIVE: { variant: "neutral", label: "Inactive" },
      ON_LEAVE: { variant: "neutral", label: "On Leave" },
      TERMINATED: { variant: "danger", label: "Terminated" },
    };

    const statusInfo = statusMap[status] || {
      variant: "neutral",
      label: status,
    };

    return <Badge variant={statusInfo.variant} size="sm">{statusInfo.label}</Badge>;
  };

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
        <Card className="text-center py-12 border-red-900/30">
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
          title="My Team"
          description={`Manager: ${team?.managerName} • ${team?.managerDesignation}`}
        />

        {/* Team Size Summary */}
        <Section>
          <Card variant="default">
            <div className="flex items-baseline justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-400 mb-2">
                  Team Size
                </p>
                <p className="text-4xl font-bold text-neutral-50">
                  {team?.teamMembers?.length || 0}
                </p>
              </div>
              <span className="text-5xl opacity-80">👥</span>
            </div>
          </Card>
        </Section>

        {/* Team Members Grid */}
        <Section title="Team Members">
          {team?.teamMembers && team.teamMembers.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {team.teamMembers.map((member) => (
                <Card key={member.id} variant="default" hover>
                  {/* Member Header */}
                  <div className="flex items-start gap-4 pb-4 border-b border-neutral-700">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-base font-semibold text-neutral-50 truncate">
                        {member.name}
                      </h3>
                      <p className="text-sm text-neutral-400 mt-0.5">
                        {member.designation}
                      </p>
                    </div>
                    <div className="flex-shrink-0 w-10 h-10 bg-neutral-700 rounded-lg flex items-center justify-center text-neutral-50 font-semibold text-sm">
                      {member.name.charAt(0).toUpperCase()}
                    </div>
                  </div>

                  {/* Member Details */}
                  <div className="space-y-3 pt-4">
                    <div>
                      <p className="text-xs font-semibold text-neutral-400 uppercase mb-1">
                        Email
                      </p>
                      <p className="text-sm text-neutral-50 break-all">
                        {member.email}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-neutral-400 uppercase mb-1">
                        Department
                      </p>
                      <p className="text-sm text-neutral-50">
                        {member.departmentName || "—"}
                      </p>
                    </div>

                    {member.salary != null && (
                      <div>
                        <p className="text-xs font-semibold text-neutral-400 uppercase mb-1">
                          Salary
                        </p>
                        <p className="text-sm text-neutral-50">
                          ${member.salary.toLocaleString()}
                        </p>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-3 border-t border-neutral-700">
                      <div className="flex-1">
                        <p className="text-xs font-semibold text-neutral-400 uppercase mb-1">
                          Status
                        </p>
                        {getStatusBadge(member.employmentStatus)}
                      </div>

                      <div className="text-right">
                        <p className="text-xs font-semibold text-neutral-400 uppercase mb-1">
                          Hire Date
                        </p>
                        <p className="text-sm text-neutral-50">
                          {new Date(member.hireDate).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="text-center py-12">
              <p className="text-neutral-400">No team members found</p>
            </Card>
          )}
        </Section>
      </div>
    </ContentWrapper>
  );
};

export default TeamPage;