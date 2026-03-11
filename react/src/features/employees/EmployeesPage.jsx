import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Card, Badge, Loader } from "../../components/ui";
import Table from "../../components/ui/Table";
import {
  PageHeader,
  ContentWrapper,
  Section,
} from "../../components/layout";
import employeeService from "../../services/employeeService";
import { useAuth } from "../../hooks/useAuth";

const EmployeesPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [pageData, setPageData] = useState({
    page: 0,
    size: 10,
    totalElements: 0,
    totalPages: 0,
    last: false,
  });

  const hasRole = (role) => user?.roles?.includes(role);

  const canCreateEmployee =
    hasRole("ADMIN") ||
    hasRole("HR") ||
    hasRole("HR_MANAGER");

  const canUpdateEmployee =
    hasRole("ADMIN") ||
    hasRole("HR");

  const canDeleteEmployee =
    hasRole("ADMIN") ||
    hasRole("HR_MANAGER");

  // ===============================
  // FETCH EMPLOYEES
  // ===============================
  const fetchEmployees = async (page = 0) => {
    setLoading(true);
    setError(null);
    try {
      const pageResponse = await employeeService.getEmployees({
        page,
        size: pageData.size,
      });
      setEmployees(pageResponse?.data || []);
      setPageData({
        page: pageResponse?.page || 0,
        size: pageResponse?.size || 10,
        totalElements: pageResponse?.totalElements || 0,
        totalPages: pageResponse?.totalPages || 0,
        last: pageResponse?.last || false,
      });
    } catch (err) {
      console.error("Failed to fetch employees:", err);
      setEmployees([]);
      setError("Failed to load employees");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees(0);
  }, []);

  // ===============================
  // DELETE HANDLER
  // ===============================
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to terminate this employee?"))
      return;

    try {
      await employeeService.deleteEmployee(id);
      fetchEmployees(pageData.page);
    } catch (err) {
      alert("Failed to delete employee");
    }
  };

  const getStatusBadge = (status) => {
    const statusMap = {
      ACTIVE: { variant: "primary", label: "Active" },
      ON_LEAVE: { variant: "neutral", label: "On Leave" },
      TERMINATED: { variant: "danger", label: "Terminated" },
    };

    const statusInfo = statusMap[status] || {
      variant: "neutral",
      label: status,
    };

    return <Badge variant={statusInfo.variant} size="sm">{statusInfo.label}</Badge>;
  };

  const tableRows = Array.isArray(employees)
    ? employees.map((emp) => [
        emp.employeeCode,
        emp.name,
        emp.email,
        emp.designation,
        emp.departmentName || "-",
        emp.roleName || "-",
        `$${emp.salary?.toLocaleString() || "0"}`,
        emp.hireDate
          ? new Date(emp.hireDate).toLocaleDateString()
          : "-",
        getStatusBadge(emp.employmentStatus),

        // ACTIONS COLUMN
        <div className="flex gap-2">
          {canUpdateEmployee && (
            <Button
              size="sm"
              variant="secondary"
              onClick={() => navigate(`/employees/edit/${emp.id}`)}
            >
              Edit
            </Button>
          )}

          {canDeleteEmployee && (
            <Button
              size="sm"
              variant="danger"
              onClick={() => handleDelete(emp.id)}
            >
              Delete
            </Button>
          )}
        </div>,
      ])
    : [];

  return (
    <ContentWrapper>
      <div className="space-y-8">
        {/* Page Header */}
        <PageHeader
          title="Employees"
          description={`Total: ${pageData.totalElements} employee${pageData.totalElements !== 1 ? "s" : ""}`}
          action={
            canCreateEmployee && (
              <Button
                variant="primary"
                size="md"
                onClick={() => navigate("/employees/create")}
              >
                + Add Employee
              </Button>
            )
          }
        />

        {/* Error State */}
        {error && (
          <Card className="text-center py-8 border-red-900/30">
            <div className="flex items-center justify-center gap-2 text-red-400">
              <span>⚠️</span>
              <p className="text-sm font-medium">{error}</p>
            </div>
          </Card>
        )}

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center py-12">
            <Loader size="lg" />
          </div>
        )}

        {/* Table */}
        {!loading && (
          <>
            <Section>
              <Table
                headings={[
                  "Code",
                  "Name",
                  "Email",
                  "Designation",
                  "Department",
                  "Role",
                  "Salary",
                  "Hire Date",
                  "Status",
                  "Actions",
                ]}
                rows={tableRows}
                loading={loading}
                emptyText="No employees found"
              />
            </Section>

            {/* Pagination */}
            {pageData.totalPages > 0 && (
              <div className="flex items-center justify-between border-t border-neutral-800 pt-6">
                <p className="text-sm text-neutral-400">
                  Page {pageData.page + 1} of {pageData.totalPages}
                </p>

                <div className="flex gap-3">
                  <Button
                    variant="secondary"
                    size="md"
                    disabled={pageData.page === 0}
                    onClick={() => fetchEmployees(pageData.page - 1)}
                  >
                    ← Previous
                  </Button>

                  <Button
                    variant="secondary"
                    size="md"
                    disabled={pageData.last}
                    onClick={() => fetchEmployees(pageData.page + 1)}
                  >
                    Next →
                  </Button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </ContentWrapper>
  );
};

export default EmployeesPage;