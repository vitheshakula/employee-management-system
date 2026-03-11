# Employee Management System - Frontend

Modern, enterprise-grade React UI for the Employee Management System backend. Built with a premium dark mode design, Tailwind CSS, and clean architecture principles.

## 🎯 Features

- **Dark Mode Premium UI** - Obsidian black (#0B0B0F) with carefully crafted color palette
- **Responsive Design** - Mobile-first, scalable to large displays (4K-ready)
- **Role-Based Access Control** - Dynamic menu rendering based on user roles
- **Clean Architecture** - Feature-based folder structure with proper separation of concerns
- **API Integration** - Fully aligned with Spring Boot backend endpoints
- **JWT Authentication** - Secure token-based auth with refresh token support
- **Dashboard** - Real-time statistics and key metrics
- **Employee Management** - List, search, filter, and paginate employees
- **Leave Management** - Apply for leave and view team leaves (for managers)
- **Team Management** - View team members (for managers/team leads)
- **Profile Management** - User settings and account management

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ and npm/yarn
- Backend running on `http://localhost:8080`

### Installation

```bash
cd react
npm install
```

### Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### Production Build

```bash
npm run build
```

Outputs to the `dist/` directory ready for deployment.

## 📁 Project Structure

```
react/
├── src/
│   ├── api/
│   │   ├── axiosConfig.js          # Axios instance with JWT interceptors
│   │   └── endpoints.js             # API endpoint constants
│   ├── components/
│   │   ├── ui/                      # Reusable UI components
│   │   │   ├── Button.jsx           # Primary button component
│   │   │   ├── Badge.jsx            # Status badge component
│   │   │   ├── Card.jsx             # Premium card container
│   │   │   ├── Input.jsx            # Form input component
│   │   │   ├── Loader.jsx           # Loading spinner
│   │   │   ├── Table.jsx            # Data table component
│   │   │   └── index.js             # Component exports
│   │   ├── layout/
│   │   │   ├── Sidebar.jsx          # Navigation sidebar (collapsible)
│   │   │   ├── TopNavbar.jsx        # Top header with user menu
│   │   │   └── MainLayout.jsx       # Combined layout wrapper
│   │   └── ProtectedRoute.jsx       # Route protection with role checks
│   ├── config/
│   │   └── menuConfig.js            # Role-based menu configuration
│   ├── context/
│   │   └── AuthContext.jsx          # Authentication context provider
│   ├── features/                    # Feature-specific pages
│   │   ├── dashboard/
│   │   │   └── DashboardPage.jsx    # Dashboard with stats
│   │   ├── employees/
│   │   │   └── EmployeesPage.jsx    # Employee list with filters
│   │   ├── leaves/
│   │   │   └── LeavesPage.jsx       # Leave management
│   │   ├── team/
│   │   │   └── TeamPage.jsx         # Team member view
│   │   └── profile/
│   │       └── ProfilePage.jsx      # User profile settings
│   ├── hooks/
│   │   └── useAuth.js               # Auth context hook
│   ├── pages/
│   │   ├── LoginPage.jsx            # Login authentication
│   │   └── RegisterPage.jsx         # User registration
│   ├── services/                    # API service layer
│   │   ├── authService.js           # Authentication API calls
│   │   ├── employeeService.js       # Employee API calls
│   │   ├── leaveService.js          # Leave API calls
│   │   └── dashboardService.js      # Dashboard API calls
│   ├── App.jsx                      # Main app with routing
│   ├── index.css                    # Global styles with design system
│   └── main.jsx                     # React entry point
├── index.html                       # HTML template
├── tailwind.config.js               # Tailwind CSS configuration
├── postcss.config.js                # PostCSS configuration
├── vite.config.js                   # Vite configuration
├── package.json                     # Dependencies
└── README.md                        # This file
```

## 🎨 Design System

### Color Palette

- **Background**: `#0B0B0F` (Obsidian 950)
- **Cards**: `#1A1A21` (Obsidian 800)
- **Borders**: `#25252E` (Obsidian 700)
- **Text Primary**: `#FFFFFF` (White)
- **Text Secondary**: `#9CA3AF` (Gray 400)
- **Primary Blue**: `#3B82F6` (Blue 500)
- **Danger Red**: `#DC2626` (Red 600)

### Spacing System

All spacing uses 4px base unit:

- `xs`: 4px
- `sm`: 8px
- `md`: 16px
- `lg`: 24px
- `xl`: 32px

### Typography

- **Headings**: Bold, 300-400 line-height
- **Body**: Regular 400 weight, 1.5 line-height
- **Small**: 12px, gray 400

### Rounded Corners

- `sm`: 6px
- `md`: 12px
- `lg`: 24px (primary used: 12px)

## 🔐 Authentication

### Token Management

Tokens are stored in localStorage (httpOnly in production recommended):

```javascript
// Set by auth service on login
localStorage.setItem('accessToken', token);
localStorage.setItem('refreshToken', refreshToken);
```

### JWT Refresh Flow

The axios interceptor automatically handles token refresh:

1. Request interceptor adds `Authorization: Bearer {token}` header
2. If 401 received, uses refresh token to get new access token
3. Retries original request with new token
4. If refresh fails, logs user out and redirects to /login

## 📋 API Integration

### Endpoint Structure

All endpoints are relative to `/api`:

```javascript
// Auth endpoints
POST /v1/auth/login
POST /v1/auth/register
POST /v1/auth/refresh
POST /v1/auth/logout

// Employee endpoints
GET  /employees              (with pagination & filters)
POST /employees              (create)
GET  /employees/team         (get manager's team)

// Leave endpoints
POST /leave                  (apply for leave)
GET  /leave/my              (user's leaves)
GET  /leave/team            (team leaves)

// Dashboard
GET  /dashboard             (dashboard stats)

// Roles
GET  /roles                 (list all roles)
```

### Response Format

All responses follow the pattern:

```json
{
  "success": true,
  "data": {},
  "message": "Success message",
  "timestamp": "2024-02-19T10:30:00"
}
```

Pagination responses:

```json
{
  "success": true,
  "data": {
    "data": [],
    "page": 0,
    "size": 10,
    "totalElements": 100,
    "totalPages": 10,
    "last": false
  }
}
```

## 🎯 Role-Based Access Control

### User Roles

- `EMPLOYEE` - Basic employee with limited access
- `TEAM_LEAD` - Can see team, approve leaves
- `MANAGER` - Can manage employees and team
- `HR` - HR operations
- `HR_MANAGER` - HR management
- `ADMIN` - Full system access

### Menu Configuration

Edit `src/config/menuConfig.js` to define which roles see which menu items:

```javascript
{
  id: 'employees',
  label: 'Employees',
  path: '/employees',
  icon: '👥',
  allowedRoles: ['EMPLOYEE', 'TEAM_LEAD', 'MANAGER', 'HR', 'HR_MANAGER', 'ADMIN'],
}
```

## 🧩 Component Usage

### Button

```jsx
<Button
  variant="primary"        // 'primary', 'danger', 'secondary', 'ghost'
  size="md"               // 'sm', 'md', 'lg', 'xl'
  disabled={false}
  loading={false}
  fullWidth={false}
  onClick={handleClick}
>
  Click me
</Button>
```

### Badge

```jsx
<Badge
  variant="success"       // 'neutral', 'primary', 'info', 'success', 'warning', 'error'
  size="md"              // 'sm', 'md', 'lg'
  icon="✓"
>
  Status
</Badge>
```

### Input

```jsx
<Input
  label="Email"
  type="email"
  placeholder="user@example.com"
  value={email}
  onChange={handleChange}
  error={errorMessage}
  required
  disabled={false}
/>
```

### Card

```jsx
<Card
  hover={true}
  clickable={false}
  onClick={handleClick}
  className="custom-class"
>
  Content
</Card>
```

### Table

```jsx
<Table
  headings={['Name', 'Email', 'Status']}
  rows={[
    ['John Doe', 'john@example.com', 'Active'],
    ['Jane Smith', 'jane@example.com', 'Inactive'],
  ]}
  onRowClick={(row, index) => handleRowClick(row)}
/>
```

## 🔌 Services

### AuthService

```javascript
import { authService } from '../services/authService';

// Login
await authService.login(email, password);

// Register
await authService.register(email, password, name);

// Logout
await authService.logout();

// Refresh token
await authService.refresh(refreshToken);

// Check auth status
authService.isAuthenticated();

// Get current user
authService.getCurrentUser();
```

### EmployeeService

```javascript
import { employeeService } from '../services/employeeService';

// Get employees with filters
await employeeService.getEmployees({
  page: 0,
  size: 10,
  name: 'search',
  departmentId: 1,
  minSalary: 50000,
});

// Get manager's team
await employeeService.getMyTeam();

// Create employee
await employeeService.createEmployee(employeeData);

// Update employee
await employeeService.updateEmployee(id, updateData);

// Delete employee
await employeeService.deleteEmployee(id);
```

### LeaveService

```javascript
import { leaveService } from '../services/leaveService';

// Apply for leave
await leaveService.applyLeave({
  startDate: '2024-03-01',
  endDate: '2024-03-05',
  reason: 'Vacation',
});

// Get user's leaves
await leaveService.getMyLeaves();

// Get team leaves (manager only)
await leaveService.getTeamLeaves();

// Approve/reject leave
await leaveService.approveLeave(leaveId);
await leaveService.rejectLeave(leaveId);
```

## 🌐 Environment Configuration

### Development

Backend running on `http://localhost:8080/api`

```javascript
// src/api/axiosConfig.js
const API_BASE_URL = 'http://localhost:8080/api';
```

### Production

Set via environment variable:

```bash
VITE_API_BASE_URL=https://api.yourdomain.com/api npm run build
```

Or create `.env.production`:

```
VITE_API_BASE_URL=https://api.yourdomain.com/api
```

## 📱 Responsive Breakpoints

Using Tailwind CSS breakpoints:

- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

Mobile-first approach: Design for mobile first, then add breakpoints for larger screens.

## ⚡ Performance Optimization

### Code Splitting

Pages are automatically code-split by React Router:

```javascript
// Each feature is a separate chunk
const DashboardPage = () => { ... }  // ~15KB
const EmployeesPage = () => { ... }  // ~20KB
```

### Lazy Loading

Images and heavy components should use React.lazy():

```javascript
const HeavyComponent = React.lazy(() => import('./Heavy'));
```

### Caching

Auth tokens cached in localStorage for persistence across sessions.

## 🧪 Testing

No tests in place currently. Add with:

```bash
npm install --save-dev vitest @testing-library/react
```

## 📚 Additional Resources

- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [React Router Docs](https://reactrouter.com)
- [Axios Docs](https://axios-http.com)
- [Vite Docs](https://vitejs.dev)

## 🐛 Troubleshooting

### CORS Issues

If you get CORS errors, ensure the backend is configured to accept requests from the frontend origin.

### Token Issues

- Clear localStorage if stuck in loop: `localStorage.clear()`
- Check token expiry in JWT: `authService.getCurrentUser()`

### Styling Issues

- Ensure Tailwind CSS is properly configured
- Check `tailwind.config.js` for proper content paths
- Rebuild with `npm run build`

## 📝 License

Proprietary - Employee Management System

## 🤝 Support

For issues or questions, refer to the backend development team.
