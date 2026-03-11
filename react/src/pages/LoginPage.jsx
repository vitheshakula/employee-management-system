import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Button, Input, Card } from '../components/ui';

/**
 * Login Page
 * Professional login form with email/password authentication
 */
const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!password) {
      newErrors.password = 'Password is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitting(true);
    try {
      const result = await login(email, password);

      if (result.success) {
        // Check if password change is required
        if (result.passwordChangeRequired) {
          navigate('/profile');
        } else {
          navigate('/dashboard');
        }
      } else {
        setErrors({ submit: result.message });
      }
    } catch (error) {
      setErrors({ submit: 'Login failed. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-obsidian-950 via-obsidian-900 to-obsidian-950 flex flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        {/* Logo & Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center gap-3 mb-6">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
              <span className="text-2xl font-bold text-white">E</span>
            </div>
          </div>
          <h1 className="text-4xl font-bold text-white mb-3">Employee Management</h1>
          <p className="text-gray-300 text-lg">Professional workforce management system</p>
        </div>

        {/* Login Card */}
        <div className="bg-gradient-to-br from-obsidian-800 via-obsidian-800 to-obsidian-900 border border-obsidian-700 rounded-2xl p-8 shadow-2xl shadow-obsidian-950/50 backdrop-blur-xl animate-slideInUp">
          <h2 className="text-2xl font-bold text-center text-white mb-8">Welcome Back</h2>

          {errors.submit && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm font-medium">
              {errors.submit}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Email"
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
              required
            />

            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
              required
            />

            <div className="flex items-center justify-between text-sm pt-2">
              <label className="flex items-center gap-2.5 text-gray-300 hover:text-white cursor-pointer transition-colors">
                <input
                  type="checkbox"
                  className="w-4 h-4 bg-obsidian-600 border border-obsidian-500 rounded cursor-pointer accent-blue-500"
                />
                <span>Remember me</span>
              </label>
              <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors font-medium">
                Forgot password?
              </a>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              loading={submitting}
              className="mt-6"
            >
              Sign In
            </Button>
          </form>

          <div className="mt-8 pt-8 border-t border-obsidian-700">
            <p className="text-gray-300 text-center">
              Don't have an account?{' '}
              <Link to="/register" className="text-blue-400 hover:text-blue-300 font-semibold transition-colors">
                Create one
              </Link>
            </p>
          </div>
        </div>

        {/* Info Box */}
        <div className="mt-8 p-5 bg-obsidian-800/50 border border-obsidian-700 rounded-xl text-center backdrop-blur-sm">
          <p className="text-sm text-gray-300 mb-2">📋 Demo Credentials</p>
          <p className="text-xs text-gray-500">Contact your administrator for test account details</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
