import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { EyeIcon, EyeOffIcon } from 'lucide-react';
import { validateEmail, validatePassword, validateForm, hasFormErrors } from '../../utils/validation';

const AdminLogin = () => {
  const { login, logout, loading, error } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [formErrors, setFormErrors] = useState<{[key: string]: string}>({});
  const [touched, setTouched] = useState<{[key: string]: boolean}>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate form
    const errors = validateForm(
      { email, password },
      {
        email: validateEmail,
        password: validatePassword
      }
    );

    setFormErrors(errors);
    setTouched({ email: true, password: true });

    if (hasFormErrors(errors)) {
      return;
    }

    try {
      await login(email, password);
      // Check if user is admin after login
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      if (user.isAdmin) {
        navigate('/admin');
      } else {
        // If not admin, logout and show error
        logout();
        setFormErrors({ general: 'Access denied. Admin privileges required.' });
      }
    } catch (err) {
      // Error is handled by AuthContext
    }
  };

  const handleFieldChange = (field: string, value: string) => {
    if (field === 'email') setEmail(value);
    if (field === 'password') setPassword(value);

    // Clear error when user starts typing
    if (formErrors[field]) {
      setFormErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleFieldBlur = (field: string) => {
    setTouched(prev => ({ ...prev, [field]: true }));

    // Validate on blur
    const value = field === 'email' ? email : password;
    const validation = field === 'email' ? validateEmail(value) : validatePassword(value);

    if (!validation.isValid) {
      setFormErrors(prev => ({ ...prev, [field]: validation.message || '' }));
    }
  };

  return (
    <div className="bg-dark min-h-screen py-12">
      <div className="max-w-md mx-auto bg-gray-800 rounded-lg shadow-md border border-gray-600 overflow-hidden">
        <div className="px-6 py-8">
          <h2 className="text-2xl font-bold text-center mb-6 text-gray-200">Admin Login</h2>

          {error && (
            <div className="bg-red-900 text-red-300 p-3 rounded-md mb-4">
              {error}
            </div>
          )}

          {formErrors.general && (
            <div className="bg-red-900 text-red-300 p-3 rounded-md mb-4">
              {formErrors.general}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
                  Admin Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={e => handleFieldChange('email', e.target.value)}
                  onBlur={() => handleFieldBlur('email')}
                  required
                  className={`w-full px-4 py-2 border rounded-md bg-gray-700 text-gray-200 focus:ring-primary focus:border-primary ${
                    formErrors.email && touched.email ? 'border-red-500' : 'border-gray-600'
                  }`}
                  placeholder="admin@trendiva.com"
                />
                {formErrors.email && touched.email && (
                  <p className="text-red-400 text-sm mt-1">{formErrors.email}</p>
                )}
              </div>
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-1">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={e => handleFieldChange('password', e.target.value)}
                    onBlur={() => handleFieldBlur('password')}
                    required
                    className={`w-full px-4 py-2 border rounded-md bg-gray-700 text-gray-200 focus:ring-primary focus:border-primary ${
                      formErrors.password && touched.password ? 'border-red-500' : 'border-gray-600'
                    }`}
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOffIcon className="h-5 w-5 text-gray-400" /> : <EyeIcon className="h-5 w-5 text-gray-400" />}
                  </button>
                </div>
                {formErrors.password && touched.password && (
                  <p className="text-red-400 text-sm mt-1">{formErrors.password}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary text-white py-2 px-4 rounded-md hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
              >
                {loading ? 'Signing in...' : 'Sign In as Admin'}
              </button>
            </div>
          </form>

          <div className="mt-6 text-center">
            <Link to="/" className="text-primary hover:text-secondary text-sm">
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
