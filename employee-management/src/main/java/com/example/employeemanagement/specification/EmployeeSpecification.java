package com.example.employeemanagement.specification;

import com.example.employeemanagement.entity.Employee;
import com.example.employeemanagement.entity.EmploymentStatus;
import jakarta.persistence.criteria.*;
import org.springframework.data.jpa.domain.Specification;

public class EmployeeSpecification {

    public static Specification<Employee> filterBy(
            String name,
            Long departmentId,
            Long roleId,
            Double minSalary,
            Double maxSalary,
            EmploymentStatus employmentStatus,
            Long reportingManagerId
    ) {
        return (Root<Employee> root,
                CriteriaQuery<?> query,
                CriteriaBuilder cb) -> {

            Predicate predicate = cb.conjunction();

            // ✅ Exclude TERMINATED but allow NULL (important fix)
            predicate = cb.and(predicate,
                    cb.or(
                            cb.isNull(root.get("employmentStatus")),
                            cb.notEqual(root.get("employmentStatus"),
                                    EmploymentStatus.TERMINATED)
                    ));

            // Name filter
            if (name != null && !name.isBlank()) {
                predicate = cb.and(predicate,
                        cb.like(
                                cb.lower(root.get("name")),
                                "%" + name.toLowerCase() + "%"
                        ));
            }

            // Department filter
            if (departmentId != null) {
                predicate = cb.and(predicate,
                        cb.equal(root.get("department").get("id"), departmentId));
            }

            // Role filter
            if (roleId != null) {
                predicate = cb.and(predicate,
                        cb.equal(root.get("role").get("id"), roleId));
            }

            // Salary filter
            if (minSalary != null) {
                predicate = cb.and(predicate,
                        cb.greaterThanOrEqualTo(root.get("salary"), minSalary));
            }

            if (maxSalary != null) {
                predicate = cb.and(predicate,
                        cb.lessThanOrEqualTo(root.get("salary"), maxSalary));
            }

            // Employment status filter
            if (employmentStatus != null) {
                predicate = cb.and(predicate,
                        cb.equal(root.get("employmentStatus"), employmentStatus));
            }

            // Reporting manager filter
            if (reportingManagerId != null) {
                Join<Object, Object> managerJoin =
                        root.join("reportingManager", JoinType.LEFT);

                predicate = cb.and(predicate,
                        cb.equal(managerJoin.get("id"), reportingManagerId));
            }

            return predicate;
        };
    }
}