import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Card, Input, Button, Loader } from "../../components/ui";
import {
  PageHeader,
  ContentWrapper,
  Section,
} from "../../components/layout";
import employeeService from "../../services/employeeService";
import apiClient from "../../api/axiosConfig";
import {
  DEPARTMENT_ENDPOINTS,
  ROLE_ENDPOINTS,
} from "../../api/endpoints";

const CreateEmployeePage = () => {
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    employeeCode: "",
    name: "",
    email: "",
    designation: "",
    hireDate: "",
    salary: "",
    departmentId: "",
    roleId: "",
  });

  const [departments, setDepartments] = useState([]);
  const [roles, setRoles] = useState([]);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(isEditMode);

  // Load dropdown data
  useEffect(() => {
    const fetchDropdownData = async () => {
      try {
        const [deptRes, roleRes] = await Promise.all([
          apiClient.get(DEPARTMENT_ENDPOINTS.LIST),
          apiClient.get(ROLE_ENDPOINTS.LIST),
        ]);

        setDepartments(deptRes.data?.data || []);
        setRoles(roleRes.data?.data || []);
      } catch (err) {
        console.error("Dropdown load error:", err);
      }
    };

    fetchDropdownData();
  }, []);

  // Load employee in edit mode
  useEffect(() => {
    if (!isEditMode) {
      setInitialLoading(false);
      return;
    }

    const fetchEmployee = async () => {
      try {
        const employee = await employeeService.getEmployeeById(id);

        setFormData({
          employeeCode: employee.employeeCode || "",
          name: employee.name || "",
          email: employee.email || "",
          designation: employee.designation || "",
          hireDate: employee.hireDate
            ? new Date(employee.hireDate).toISOString().split("T")[0]
            : "",
          salary: employee.salary || "",
          departmentId: employee.department?.id
            ? String(employee.department.id)
            : "",
          roleId: employee.role?.id ? String(employee.role.id) : "",
        });
      } catch (err) {
        console.error("Failed to load employee", err);
        setErrors({ submit: "Failed to load employee data" });
      } finally {
        setInitialLoading(false);
      }
    };

    fetchEmployee();
  }, [id, isEditMode]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.employeeCode) newErrors.employeeCode = "Required";
    if (!formData.name) newErrors.name = "Required";
    if (!formData.email) newErrors.email = "Required";
    if (!formData.designation) newErrors.designation = "Required";
    if (!formData.hireDate) newErrors.hireDate = "Required";
    if (!formData.salary) newErrors.salary = "Required";
    if (!formData.departmentId) newErrors.departmentId = "Required";
    if (!formData.roleId) newErrors.roleId = "Required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      setLoading(true);

      const payload = {
        ...formData,
        salary: parseFloat(formData.salary),
        departmentId: parseInt(formData.departmentId),
        roleId: parseInt(formData.roleId),
      };

      if (isEditMode) {
        await employeeService.updateEmployee(id, payload);
      } else {
        await employeeService.createEmployee(payload);
      }

      navigate("/employees");
    } catch (err) {
      console.error("Submit error:", err);
      setErrors({ submit: err?.message || "Operation failed" });
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
    return (
      <ContentWrapper>
        <div className="flex items-center justify-center h-96">
          <Loader size="lg" />
        </div>
      </ContentWrapper>
    );
  }

  return (
    <ContentWrapper>
      <div className="space-y-8">
        <PageHeader
          title={isEditMode ? "Edit Employee" : "Create Employee"}
          description={
            isEditMode
              ? "Update employee information"
              : "Add a new employee to the system"
          }
        />

        <Section>
          <Card>
            {errors.submit && (
              <div className="mb-6 p-4 bg-red-900/20 border border-red-800/30 rounded-xl text-red-300 text-sm flex items-start gap-3">
                <span>⚠️</span>
                <p>{errors.submit}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Employee Code & Name */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  id="employeeCode"
                  label="Employee Code"
                  type="text"
                  name="employeeCode"
                  value={formData.employeeCode}
                  onChange={handleChange}
                  error={errors.employeeCode}
                  required
                  disabled={isEditMode}
                />

                <Input
                  id="name"
                  label="Full Name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  error={errors.name}
                  required
                />
              </div>

              {/* Email & Designation */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  id="email"
                  label="Email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  error={errors.email}
                  required
                />

                <Input
                  id="designation"
                  label="Designation"
                  type="text"
                  name="designation"
                  value={formData.designation}
                  onChange={handleChange}
                  error={errors.designation}
                  required
                />
              </div>

              {/* Hire Date & Salary */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  id="hireDate"
                  label="Hire Date"
                  type="date"
                  name="hireDate"
                  value={formData.hireDate}
                  onChange={handleChange}
                  error={errors.hireDate}
                  required
                />

                <Input
                  id="salary"
                  label="Salary"
                  type="number"
                  name="salary"
                  value={formData.salary}
                  onChange={handleChange}
                  error={errors.salary}
                  required
                  step="0.01"
                />
              </div>

              {/* Department & Role */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="department" className="block text-sm font-medium text-neutral-50 mb-2">
                    Department
                    <span className="text-red-400 ml-1">*</span>
                  </label>
                  <select
                    id="department"
                    name="departmentId"
                    value={formData.departmentId}
                    onChange={handleChange}
                    className={`
                      w-full px-4 py-2.5
                      bg-neutral-900 text-neutral-50
                      border rounded-xl
                      transition-colors duration-200
                      focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-neutral-950 focus:ring-neutral-50
                      disabled:opacity-50 disabled:cursor-not-allowed
                      ${errors.departmentId ? "border-red-900/50" : "border-neutral-700 hover:border-neutral-600"}
                    `.trim()}
                    required
                  >
                    <option value="">Select a department</option>
                    {departments.map((dept) => (
                      <option key={dept.id} value={dept.id}>
                        {dept.name}
                      </option>
                    ))}
                  </select>
                  {errors.departmentId && (
                    <p className="mt-2 text-sm text-red-400">{errors.departmentId}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="role" className="block text-sm font-medium text-neutral-50 mb-2">
                    Role
                    <span className="text-red-400 ml-1">*</span>
                  </label>
                  <select
                    id="role"
                    name="roleId"
                    value={formData.roleId}
                    onChange={handleChange}
                    className={`
                      w-full px-4 py-2.5
                      bg-neutral-900 text-neutral-50
                      border rounded-xl
                      transition-colors duration-200
                      focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-neutral-950 focus:ring-neutral-50
                      disabled:opacity-50 disabled:cursor-not-allowed
                      ${errors.roleId ? "border-red-900/50" : "border-neutral-700 hover:border-neutral-600"}
                    `.trim()}
                    required
                  >
                    <option value="">Select a role</option>
                    {roles.map((role) => (
                      <option key={role.id} value={role.id}>
                        {role.name}
                      </option>
                    ))}
                  </select>
                  {errors.roleId && (
                    <p className="mt-2 text-sm text-red-400">{errors.roleId}</p>
                  )}
                </div>
              </div>

              {/* Form Actions */}
              <div className="flex gap-4 pt-4 border-t border-neutral-800">
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  disabled={loading}
                  loading={loading}
                >
                  {isEditMode ? "Update Employee" : "Create Employee"}
                </Button>

                <Button
                  type="button"
                  variant="secondary"
                  size="md"
                  onClick={() => navigate("/employees")}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </Card>
        </Section>
      </div>
    </ContentWrapper>
  );
};

export default CreateEmployeePage;