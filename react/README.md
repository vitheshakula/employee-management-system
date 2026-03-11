# Employee Management System - React Frontend

A modern, enterprise-grade React UI built with premium dark mode design, Tailwind CSS, and clean architecture principles. Fully integrated with Spring Boot backend.

## 🎯 Key Features

✅ **Premium Dark Mode UI** - Obsidian black theme with carefully crafted colors  
✅ **Mobile-First Responsive Design** - 4K-ready layout  
✅ **Role-Based Access Control** - Dynamic menu and route protection  
✅ **Clean Architecture** - Feature-based structure with proper separation of concerns  
✅ **JWT Authentication** - Secure token management with automatic refresh  
✅ **Real-Time Dashboard** - Key statistics and metrics  
✅ **Employee Management** - Search, filter, paginate, and manage employees  
✅ **Leave Management** - Apply and track leave requests  
✅ **Team Management** - View team members (for managers)  
✅ **User Profiles** - Settings and account management  

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ with npm/yarn
- Spring Boot backend running on `http://localhost:8080`

### Installation & Development

```bash
# Install dependencies
cd react
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

The app will be available at `http://localhost:3000`

## 📂 Project Structure

**Feature-based architecture:**
```
src/
├── components/ui/          # Reusable UI components (Button, Badge, Card, etc.)
├── components/layout/      # Layout components (Sidebar, TopNavbar, MainLayout)
├── features/               # Page components by feature
│   ├── dashboard/
│   ├── employees/
│   ├── leaves/
│   ├── team/
│   └── profile/
├── services/               # API service layer
├── api/                    # Axios config and endpoints
├── config/                 # App configuration
├── context/                # React Context (Auth)
└── hooks/                  # Custom React hooks
```

## 🎨 Design System

**Color Scheme (Dark Mode):**
- Background: `#0B0B0F` (Obsidian 950)
- Cards: `#1A1A21` (Obsidian 800)
- Primary Blue: `#3B82F6`
- Danger Red: `#DC2626`
- Text Primary: `#FFFFFF`
- Text Secondary: `#9CA3AF`

**Spacing:** 4px base unit (xs, sm, md, lg, xl)  
**Rounded Corners:** 12px (primary), 6px (sm), 24px (lg)  
**Shadows:** Subtle, multi-layer for depth

## 🔐 Authentication

- JWT-based authentication with access + refresh tokens
- Automatic token refresh via axios interceptor
- Secure logout and token cleanup
- Protected routes with role-based access control

## 🧩 Major Components

### UI Components
- **Button** - Primary, danger, secondary, ghost variants
- **Badge** - Status indicators with multiple variants
- **Card** - Premium container component
- **Input** - Form input with validation
- **Table** - Data display with pagination
- **Loader** - Loading spinner (regular & fullscreen)

### Layout
- **Sidebar** - Collapsible navigation (role-aware)
- **TopNavbar** - Header with user menu and logout
- **MainLayout** - Combined layout wrapper

### Pages
- **Dashboard** - Key metrics and statistics
- **Employees** - List with search, filters, pagination
- **Leaves** - Apply and track leave requests
- **Team** - Manager's team view (for MANAGER/TEAM_LEAD roles)
- **Profile** - User settings and account info
- **Login/Register** - Authentication pages

## 📡 API Integration

All endpoints aligned with Spring Boot backend:

```
GET    /api/dashboard                    # Dashboard stats
GET    /api/employees                    # Employee list (paginated, filtered)
POST   /api/employees                    # Create employee
GET    /api/employees/team               # Get manager's team
GET    /api/leave/my                     # User's leaves
GET    /api/leave/team                   # Team leaves (manager only)
POST   /api/leave                        # Apply for leave
POST   /api/v1/auth/login               # Login
POST   /api/v1/auth/register            # Register
POST   /api/v1/auth/refresh             # Refresh token
POST   /api/v1/auth/logout              # Logout
```

## 📖 Documentation

See **[DEVELOPMENT.md](./DEVELOPMENT.md)** for:
- Detailed project structure
- Component usage examples
- Service/API integration guide
- Environment configuration
- Troubleshooting tips

## 🛠️ Technology Stack

- **React 18** - UI framework
- **React Router v6** - Client-side routing
- **Axios** - HTTP client with interceptors
- **Tailwind CSS** - Utility-first CSS
- **Vite** - Build tool and dev server

## 🚢 Deployment

### Production Build
```bash
npm run build
```
Outputs to `dist/` directory optimized for production.

### Environment Configuration
```bash
VITE_API_BASE_URL=https://api.yourdomain.com/api npm run build
```

## 📝 License

Proprietary - Employee Management System

---

**Built with ❤️ for Enterprise Excellence**
- `POST /api/v1/auth/login` - Login user
- `POST /api/v1/auth/refresh` - Refresh token
- `POST /api/v1/auth/logout` - Logout
- `GET /api/v1/employees` - List employees
- `POST /api/v1/employees` - Create employee (Admin)
- `PUT /api/v1/employees/{id}` - Update employee (Admin)
- `DELETE /api/v1/employees/{id}` - Delete employee (Admin)
