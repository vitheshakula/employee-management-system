# Employee Management System - Setup Guide

## 🚀 Initial Setup

### Prerequisites
- Node.js 16+ and npm/yarn
- Backend Spring Boot application running on `http://localhost:8080`

### Installation Steps

1. **Install Dependencies**
   ```bash
   cd react
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:3000`

3. **Build for Production**
   ```bash
   npm run build
   ```
   Output directory: `dist/`

## 🔧 Configuration

### Backend API URL

**Development:** Defaults to `http://localhost:8080/api`

**Production:** Set environment variable before building:
```bash
VITE_API_BASE_URL=https://api.yourdomain.com/api npm run build
```

Or create `.env.production`:
```
VITE_API_BASE_URL=https://api.yourdomain.com/api
```

## 📁 File Structure

### Essential Files

- **`src/App.jsx`** - Main app with routing
- **`src/main.jsx`** - React entry point
- **`src/index.css`** - Global styles with design system
- **`tailwind.config.js`** - Tailwind configuration
- **`vite.config.js`** - Vite build configuration
- **`package.json`** - Dependencies and scripts

### src/ Directory

```
src/
├── api/                    # API configuration
│   ├── axiosConfig.js     # Axios instance + interceptors
│   └── endpoints.js       # API endpoint URLs
├── components/            # Reusable components
│   ├── ui/               # UI library components
│   ├── layout/           # Layout components
│   └── ProtectedRoute.jsx # Route wrapper
├── config/               # Configuration
│   ├── menuConfig.js     # Navigation menu config
│   └── config.js         # App-wide config
├── context/              # React Context
│   └── AuthContext.jsx   # Auth context provider
├── features/             # Feature pages
│   ├── dashboard/        # Dashboard page
│   ├── employees/        # Employees page
│   ├── leaves/           # Leaves page
│   ├── team/             # Team page
│   └── profile/          # Profile page
├── hooks/                # Custom hooks
│   └── useAuth.js        # Auth hook
├── pages/                # Auth pages
│   ├── LoginPage.jsx     # Login
│   └── RegisterPage.jsx  # Register
├── services/             # API services
│   ├── authService.js    # Auth API
│   ├── employeeService.js # Employee API
│   ├── leaveService.js   # Leave API
│   └── dashboardService.js # Dashboard API
├── utils/                # Utilities
│   └── helpers.js        # Helper functions
├── App.jsx               # Main app
├── index.css             # Global styles
└── main.jsx              # Entry point
```

## 🎨 Customization

### Theme Colors

Edit `tailwind.config.js`:

```javascript
colors: {
  obsidian: {
    950: "#0B0B0F",  // Change background
    800: "#1A1A21",  // Change card color
  },
  primary: {
    blue: "#3B82F6",  // Primary color
  },
}
```

### Menu Items

Edit `src/config/menuConfig.js` to add/remove navigation items or change role requirements.

### API Base URL

Edit `src/api/axiosConfig.js`:

```javascript
const API_BASE_URL = 'https://your-api.com/api';
```

## 🔐 Authentication Flow

1. **Login/Register** - User submits credentials
2. **Token Storage** - Access + refresh tokens stored in localStorage
3. **API Requests** - Access token automatically added to headers
4. **Token Refresh** - If 401, refresh token is used to get new access token
5. **Auto Logout** - If refresh fails, user is logged out

## 📱 Responsive Testing

### Breakpoints (Tailwind)
- Mobile: 320px - 639px
- Tablet: 640px - 1023px
- Desktop: 1024px+

### Test Devices
- iPhone/Android (375px, 390px)
- iPad (768px, 1024px)
- Desktop (1920px, 2560px for 4K)

## 🐛 Common Issues

### CORS Errors

**Problem:** "Access to XMLHttpRequest... blocked by CORS policy"

**Solution:** Ensure backend is configured to accept your frontend origin

### Token Issues

**Problem:** Stuck in login loop

**Solution:** Clear browser storage:
```javascript
// Open DevTools console
localStorage.clear();
sessionStorage.clear();
```

### Styling Not Applied

**Problem:** Tailwind classes not showing

**Solution:**
1. Check `tailwind.config.js` content path includes all files
2. Rebuild project: `npm run build`
3. Clear browser cache (Ctrl+Shift+R)

## 🚢 Deployment

### Vercel

```bash
npx vercel deploy
```

Set environment variables in Vercel dashboard.

### Netlify

```bash
npm run build
# Drag & drop dist/ folder to Netlify
```

Or use Netlify CLI:
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Docker

Create `Dockerfile`:
```dockerfile
FROM node:18 AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Build and run:
```bash
docker build -t employee-management-ui .
docker run -p 80:80 employee-management-ui
```

## 📚 Learning Resources

- [React Docs](https://react.dev)
- [React Router](https://reactrouter.com)
- [Tailwind CSS](https://tailwindcss.com)
- [Axios](https://axios-http.com)
- [Vite](https://vitejs.dev)

## 💡 Best Practices

1. **Component Organization** - Keep components small and focused
2. **Props Validation** - Validate component props
3. **Error Handling** - Always handle API errors gracefully
4. **Performance** - Use React.memo and lazy loading
5. **Accessibility** - Use semantic HTML and ARIA labels
6. **Testing** - Write unit tests for services and utilities
7. **Security** - Never store sensitive data in localStorage; use httpOnly cookies in production

## 📞 Support

For issues or questions:
1. Check [DEVELOPMENT.md](./DEVELOPMENT.md) for detailed docs
2. Review component examples in feature pages
3. Check browser DevTools console for errors
│   ├── EmployeesPage.jsx  # Employees list (read-only for users)
│   └── CreateEmployeePage.jsx # Create employee (admin only)
├── App.jsx                # Main app with routing
├── main.jsx               # React entry point
└── index.css              # Global styles
```

## Key Features

### Authentication
- **JWT Authentication**: Access and Refresh tokens stored in localStorage
- **Automatic Token Refresh**: Axios interceptor handles token refresh on 401
- **Protected Routes**: Routes require authentication
- **Role-based Access**: Admin-only routes require ROLE_ADMIN

### Components
- **AuthContext**: Global authentication state management
- **useAuth Hook**: Easy access to auth state and methods
- **ProtectedRoute**: Route wrapper for authentication and authorization
- **Navbar**: Responsive navigation with role-based links

### API Integration
- **Axios Config**: Centralized HTTP client with interceptors
- **Endpoint Constants**: All API endpoints defined in one place
- **Error Handling**: Global error handling with automatic token refresh

## Environment Variables

Create a `.env.local` file if you need to customize:
```
VITE_API_BASE_URL=http://localhost:8080/api/v1
```

## Available Routes

- `/` → Redirects to `/dashboard`
- `/login` → Login page (public)
- `/register` → Registration page (public)
- `/dashboard` → Dashboard (protected)
- `/employees` → Employees list (protected)
- `/employees/create` → Create employee (protected, admin only)

## Default Test User (Backend must provide)

For testing, use credentials provided by your backend registration/seeding.

## Production Deployment

1. Build the project:
   ```bash
   npm run build
   ```

2. Deploy the `dist` folder to your hosting platform (Netlify, Vercel, AWS S3, etc.)

3. Update `VITE_API_BASE_URL` to your production backend URL

4. Ensure CORS is properly configured on your backend for production domain

## Troubleshooting

### 401 Unauthorized errors
- Check if access token is expired
- Verify refresh token is valid
- Check backend JWT configuration

### CORS errors
- Backend must allow requests from your frontend origin
- Configure CORS in Spring Boot with appropriate allowed origins

### Blank page after login
- Check browser console for errors
- Verify tokens are being stored in localStorage
- Confirm backend API is running

## Support

For issues or improvements, refer to the backend API documentation and ensure both frontend and backend are running correctly.
