import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { EyeIcon, EyeOffIcon, CheckCircleIcon, XCircleIcon, CrownIcon, SparklesIcon } from 'lucide-react';
import { validateName, validateGmail, validatePassword, validateConfirmPassword } from '../../utils/validation';

const Register = () => {
  const { register, loading, error } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);

  // Password validation
  const hasMinLength = password.length >= 8;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const passwordsMatch = password === confirmPassword;

  // Gmail validation
  const isGmail = /^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(email);

  // Name validation: only letters and spaces allowed
  const isValidName = /^[a-zA-Z]+(\s[a-zA-Z]+)?$/.test(name);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate all fields
    const nameValidation = validateName(name);
    const emailValidation = validateGmail(email);
    const passwordValidation = validatePassword(password);
    const confirmPasswordValidation = validateConfirmPassword(password, confirmPassword);

    if (!nameValidation.isValid || !emailValidation.isValid || !passwordValidation.isValid || !confirmPasswordValidation.isValid || !agreeTerms) {
      return;
    }

    try {
      await register(name, email, password);
      navigate('/dashboard');
    } catch (err) {
      // Error is handled by AuthContext
    }
  };

  return (
    <div className="bg-luxury-black min-h-screen py-16 relative overflow-hidden">
      {/* Luxury background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-64 h-64 border-2 border-luxury-gold/10 rounded-full animate-luxury-pulse"></div>
        <div className="absolute top-40 right-32 w-48 h-48 border border-luxury-gold/15 rounded-full"></div>
        <div className="absolute bottom-32 left-1/3 w-32 h-32 border border-luxury-gold/20 rounded-full"></div>
      </div>

      <div className="relative max-w-lg mx-auto bg-luxury-black-light rounded-2xl shadow-luxury-lg border-2 border-luxury-gold/30 overflow-hidden backdrop-blur-md">
        <div className="px-8 py-10">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <CrownIcon className="h-12 w-12 text-luxury-gold animate-luxury-pulse" />
            </div>
            <h2 className="text-3xl font-luxury font-bold mb-2 bg-gold-gradient bg-clip-text text-transparent">
              Join TRENDIVA
            </h2>
            <p className="text-luxury-cream/70 text-sm">
              Create your premium account for exclusive access
            </p>
          </div>

          {error && <div className="bg-red-900 text-red-300 p-3 rounded-md mb-4">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="space-y-4">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-luxury-cream mb-2 font-heading">
                  Full Name
                </label>
                <div className="relative">
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full px-4 py-3 border-2 border-luxury-gold/30 rounded-lg bg-luxury-black text-luxury-cream focus:ring-2 focus:ring-luxury-gold focus:border-luxury-gold transition-all duration-300 placeholder-luxury-cream/50"
                    placeholder="Enter your full name"
                  />
                  <SparklesIcon className="absolute right-3 top-3 h-5 w-5 text-luxury-gold/50" />
                </div>
                {name && !isValidName && (
                  <p className="text-sm text-red-400 mt-2 flex items-center">
                    <XCircleIcon className="h-4 w-4 mr-1" />
                    Name should not contain numbers or special characters
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-luxury-cream mb-2 font-heading">
                  Email Address
                </label>
                <div className="relative">
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-4 py-3 border-2 border-luxury-gold/30 rounded-lg bg-luxury-black text-luxury-cream focus:ring-2 focus:ring-luxury-gold focus:border-luxury-gold transition-all duration-300 placeholder-luxury-cream/50"
                    placeholder="your@gmail.com"
                  />
                  <CrownIcon className="absolute right-3 top-3 h-5 w-5 text-luxury-gold/50" />
                </div>
                {!isGmail && email && (
                  <p className="text-sm text-red-400 mt-2 flex items-center">
                    <XCircleIcon className="h-4 w-4 mr-1" />
                    Only Gmail addresses are allowed
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-luxury-cream mb-2 font-heading">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full px-4 py-3 border-2 border-luxury-gold/30 rounded-lg bg-luxury-black text-luxury-cream focus:ring-2 focus:ring-luxury-gold focus:border-luxury-gold transition-all duration-300 placeholder-luxury-cream/50"
                    placeholder="Create a strong password"
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-3 flex items-center hover:text-luxury-gold transition-colors duration-300"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOffIcon className="h-5 w-5 text-luxury-gold/70" /> : <EyeIcon className="h-5 w-5 text-luxury-gold/70" />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label htmlFor="confirm-password" className="block text-sm font-medium text-luxury-cream mb-2 font-heading">
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    id="confirm-password"
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    className="w-full px-4 py-3 border-2 border-luxury-gold/30 rounded-lg bg-luxury-black text-luxury-cream focus:ring-2 focus:ring-luxury-gold focus:border-luxury-gold transition-all duration-300 placeholder-luxury-cream/50"
                    placeholder="Confirm your password"
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-3 flex items-center hover:text-luxury-gold transition-colors duration-300"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? <EyeOffIcon className="h-5 w-5 text-luxury-gold/70" /> : <EyeIcon className="h-5 w-5 text-luxury-gold/70" />}
                  </button>
                </div>
                {confirmPassword && !passwordsMatch && (
                  <p className="text-sm text-red-400 mt-2 flex items-center">
                    <XCircleIcon className="h-4 w-4 mr-1" />
                    Passwords do not match
                  </p>
                )}
              </div>

              {/* Password requirements */}
              {password && (
                <div className="bg-luxury-black p-4 rounded-xl border-2 border-luxury-gold/20 shadow-gold">
                  <p className="text-sm font-medium text-luxury-gold mb-3 font-heading flex items-center">
                    <SparklesIcon className="h-4 w-4 mr-2" />
                    Password requirements:
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-center text-sm">
                      {hasMinLength ? <CheckCircleIcon className="h-4 w-4 text-green-400 mr-3" /> : <XCircleIcon className="h-4 w-4 text-red-400 mr-3" />}
                      <span className={hasMinLength ? 'text-luxury-cream' : 'text-luxury-cream/70'}>At least 8 characters</span>
                    </li>
                    <li className="flex items-center text-sm">
                      {hasUpperCase ? <CheckCircleIcon className="h-4 w-4 text-green-400 mr-3" /> : <XCircleIcon className="h-4 w-4 text-red-400 mr-3" />}
                      <span className={hasUpperCase ? 'text-luxury-cream' : 'text-luxury-cream/70'}>At least one uppercase letter</span>
                    </li>
                    <li className="flex items-center text-sm">
                      {hasLowerCase ? <CheckCircleIcon className="h-4 w-4 text-green-400 mr-3" /> : <XCircleIcon className="h-4 w-4 text-red-400 mr-3" />}
                      <span className={hasLowerCase ? 'text-luxury-cream' : 'text-luxury-cream/70'}>At least one lowercase letter</span>
                    </li>
                    <li className="flex items-center text-sm">
                      {hasNumber ? <CheckCircleIcon className="h-4 w-4 text-green-400 mr-3" /> : <XCircleIcon className="h-4 w-4 text-red-400 mr-3" />}
                      <span className={hasNumber ? 'text-luxury-cream' : 'text-luxury-cream/70'}>At least one number</span>
                    </li>
                  </ul>
                </div>
              )}

              {/* Terms */}
              <div className="flex items-start">
                <input
                  id="terms"
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  required
                  className="h-5 w-5 text-luxury-gold focus:ring-luxury-gold border-luxury-gold/30 rounded mt-1 bg-luxury-black"
                />
                <label htmlFor="terms" className="ml-3 block text-sm text-luxury-cream/80 leading-relaxed">
                  I agree to the{' '}
                  <Link to="/terms" className="text-luxury-gold hover:text-luxury-gold-light font-medium underline decoration-luxury-gold/50 hover:decoration-luxury-gold transition-all duration-300">
                    Terms of Service
                  </Link>{' '}
                  and{' '}
                  <Link to="/privacy" className="text-luxury-gold hover:text-luxury-gold-light font-medium underline decoration-luxury-gold/50 hover:decoration-luxury-gold transition-all duration-300">
                    Privacy Policy
                  </Link>
                </label>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={
                  loading ||
                  !passwordsMatch ||
                  !hasMinLength ||
                  !hasUpperCase ||
                  !hasLowerCase ||
                  !hasNumber ||
                  !agreeTerms ||
                  !isGmail ||
                  !isValidName
                }
                className="w-full bg-gold-gradient text-luxury-black py-4 px-6 rounded-xl font-luxury font-bold text-lg hover:shadow-gold transition-all duration-300 hover:scale-105 disabled:bg-luxury-black-light disabled:text-luxury-cream/50 disabled:cursor-not-allowed disabled:hover:scale-100 border-2 border-luxury-gold hover:border-luxury-gold-light flex items-center justify-center"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-luxury-black border-t-transparent mr-3"></div>
                    Creating Premium Account...
                  </>
                ) : (
                  <>
                    <CrownIcon className="h-5 w-5 mr-2" />
                    Create Premium Account
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Social login */}
          <div className="mt-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-luxury-gold/30"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-luxury-black-light text-luxury-cream/60 font-heading">Or continue with</span>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4">
              <a
                href="https://accounts.google.com/oauth/authorize?client_id=demo_client_id&redirect_uri=http://localhost:3000/auth/google/callback&scope=email%20profile&response_type=code"
                className="w-full flex justify-center py-3 px-4 border-2 border-luxury-gold/30 rounded-lg shadow-luxury bg-luxury-black text-luxury-cream font-medium hover:bg-luxury-gold/10 hover:border-luxury-gold focus:outline-none focus:ring-2 focus:ring-luxury-gold transition-all duration-300 hover:scale-105"
              >
                <CrownIcon className="h-5 w-5 mr-2" />
                Google
              </a>
              <a
                href="https://www.facebook.com/v12.0/dialog/oauth?client_id=demo_client_id&redirect_uri=http://localhost:3000/auth/facebook/callback&scope=email"
                className="w-full flex justify-center py-3 px-4 border-2 border-luxury-gold/30 rounded-lg shadow-luxury bg-luxury-black text-luxury-cream font-medium hover:bg-luxury-gold/10 hover:border-luxury-gold focus:outline-none focus:ring-2 focus:ring-luxury-gold transition-all duration-300 hover:scale-105"
              >
                <SparklesIcon className="h-5 w-5 mr-2" />
                Facebook
              </a>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-luxury-cream/70 text-sm">
              Already have a premium account?{' '}
              <Link to="/login" className="text-luxury-gold hover:text-luxury-gold-light font-medium underline decoration-luxury-gold/50 hover:decoration-luxury-gold transition-all duration-300">
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
