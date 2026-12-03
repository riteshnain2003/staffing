import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import {Eye,EyeOff,
  Lock,
  Mail,
  User,
  Building2,
  Briefcase,
  AlertCircle,
  CheckCircle2,
  Loader2,
  ArrowLeft,
  X,
  KeyRound,
  ShieldCheck,
  Sparkles
} from 'lucide-react';

// Brand Google Multi-Color Icon
const GoogleIcon = () => (
  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.65v3.03h3.88c2.27-2.09 3.665-5.17 3.665-9.12z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.03c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.27v3.13C3.25 21.36 7.31 24 12 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.28 14.29c-.25-.72-.38-1.49-.38-2.29s.13-1.57.38-2.29V6.57H1.27C.46 8.2 0 10.04 0 12s.46 3.8 1.27 5.43l4.01-3.14z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.25 2.64 1.27 6.57l4.01 3.14c.95-2.83 3.6-4.96 6.72-4.96z"
    />
  </svg>
);

// Brand Microsoft Outlook Icon
const OutlookIcon = () => (
  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="1" y="1" width="10" height="10" fill="#F25022" rx="1.5" />
    <rect x="13" y="1" width="10" height="10" fill="#7FBA00" rx="1.5" />
    <rect x="1" y="13" width="10" height="10" fill="#00A4EF" rx="1.5" />
    <rect x="13" y="13" width="10" height="10" fill="#FFB900" rx="1.5" />
  </svg>
);

// Password strength evaluator helper
const getPasswordStrength = (pwd) => {
  if (!pwd) return { score: 0, label: '', color: 'bg-slate-200' };
  let score = 0;
  if (pwd.length >= 8) score += 1;
  if (/[A-Z]/.test(pwd)) score += 1;
  if (/[0-9]/.test(pwd)) score += 1;
  if (/[^A-Za-z0-9]/.test(pwd)) score += 1;

  switch (score) {
    case 1:
      return { score: 1, label: 'Weak', color: 'bg-rose-500', text: 'text-rose-500' };
    case 2:
      return { score: 2, label: 'Fair', color: 'bg-amber-500', text: 'text-amber-500' };
    case 3:
      return { score: 3, label: 'Good', color: 'bg-blue-500', text: 'text-blue-500' };
    case 4:
      return { score: 4, label: 'Strong', color: 'bg-emerald-500', text: 'text-emerald-500' };
    default:
      return { score: 0, label: 'Too short', color: 'bg-slate-200', text: 'text-slate-400' };
  }
};

const Signup = ({ initialMode = 'signin' }) => {
  const location = useLocation();
  const navigate = useNavigate();

  // Detect mode from route, query parameter (?mode=register or ?mode=signin) or default prop
  const searchParams = new URLSearchParams(location.search);
  const requestedMode = searchParams.get('mode') || (location.pathname.includes('signup') || location.pathname.includes('register') ? 'register' : initialMode);

  const [mode, setMode] = useState(requestedMode === 'register' ? 'register' : 'signin');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [oauthLoading, setOauthLoading] = useState(null); // 'google' | 'outlook' | null
  const [serverError, setServerError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  
  // Forgot password modal state
  const [isForgotModalOpen, setIsForgotModalOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSubmitting, setForgotSubmitting] = useState(false);
  const [forgotSuccess, setForgotSuccess] = useState('');
  const [forgotError, setForgotError] = useState('');

  const {
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: '',
      name: '',
      agencyName: '',
      role: 'agency_admin',
      terms: false,
    },
    mode: 'onTouched',
  });

  const watchedPassword = watch('password', '');

  // If user already logged in, redirect straight to dashboard
  useEffect(() => {
    const storedAuth = localStorage.getItem('staffingos_auth');
    if (storedAuth) {
      navigate('/dashboard', { replace: true });
    }
  }, [navigate]);

  // Pre-load remembered email from localStorage if available
  useEffect(() => {
    const savedEmail = localStorage.getItem('staffingos_remembered_email');
    if (savedEmail) {
      setValue('email', savedEmail);
      setRememberMe(true);
    }
  }, [setValue]);

  // Handle switching tabs smoothly between Sign In and Register
  const handleToggleMode = (newMode) => {
    if (newMode === mode) return;
    setMode(newMode);
    setServerError('');
    setSuccessMessage('');
    
    // Retain entered email for convenience while resetting password/validation states
    const currentEmail = getValues('email');
    reset({
      email: currentEmail || '',
      password: '',
      confirmPassword: '',
      name: '',
      agencyName: '',
      role: 'agency_admin',
      terms: false,
    });
  };

  // Google & Microsoft Outlook SSO handler
  const handleOAuthLogin = async (provider) => {
    setOauthLoading(provider);
    setServerError('');
    setSuccessMessage('');

    // Check if production environment variables are provided
    const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
    const azureClientId = import.meta.env.VITE_AZURE_CLIENT_ID || import.meta.env.VITE_MICROSOFT_CLIENT_ID;

    try {
      if (provider === 'google' && googleClientId) {
        // Production Google OAuth2 Redirect
        const redirectUri = window.location.origin + '/oauth/callback';
        const scope = encodeURIComponent('openid email profile');
        window.location.href = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${googleClientId}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=token&scope=${scope}&prompt=select_account`;
        return;
      } else if (provider === 'outlook' && azureClientId) {
        // Production Microsoft Entra ID / Outlook Redirect
        const redirectUri = window.location.origin + '/oauth/callback';
        const scope = encodeURIComponent('openid profile email User.Read');
        window.location.href = `https://login.microsoftonline.com/common/oauth2/v2.0/authorize?client_id=${azureClientId}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=token&scope=${scope}`;
        return;
      }

      // Smooth interactive demonstration mode (seamless test experience without requiring external cloud accounts setup)
      await new Promise((resolve) => setTimeout(resolve, 900));

      const mockUser =
        provider === 'google'
          ? {
              name: 'Sarah Connor',
              email: 'sarah.c@staffingpartners.com',
              provider: 'Google Workspace',
              role: mode === 'register' ? 'Registered Agency Admin' : 'Staffing Admin',
            }
          : {
              name: 'David Miller',
              email: 'david.m@staffingcorp.onmicrosoft.com',
              provider: 'Microsoft Outlook (Office 365)',
              role: mode === 'register' ? 'Registered Agency Admin' : 'Staffing Admin',
            };

      const actionText = mode === 'register' ? 'account registered and authenticated' : 'signed in';
      setSuccessMessage(
        `Success! You have ${actionText} via ${mockUser.provider} as ${mockUser.name}. Redirecting to dashboard...`
      );

      // Persist authenticated state
      localStorage.setItem('staffingos_auth', JSON.stringify({ ...mockUser, token: 'mock-sso-token-staffingos-2026' }));

      // Redirect directly to dashboard
      setTimeout(() => {
        navigate('/dashboard', { replace: true });
      }, 700);
    } catch (err) {
      setServerError(`Authentication with ${provider === 'google' ? 'Google' : 'Outlook'} failed. Please try again.`);
    } finally {
      setOauthLoading(null);
    }
  };

  // Submission handler for both Sign In and Register
  const onSubmit = async (formData) => {
    setServerError('');
    setSuccessMessage('');

    // Handle "Remember Me" local persistence
    if (rememberMe && formData.email) {
      localStorage.setItem('staffingos_remembered_email', formData.email);
    } else {
      localStorage.removeItem('staffingos_remembered_email');
    }

    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 800));

      if (mode === 'signin') {
        // Sign In Flow
        setSuccessMessage(`Welcome back! Successfully logged into StaffingOS. Redirecting to dashboard...`);
        localStorage.setItem(
          'staffingos_auth',
          JSON.stringify({
            name: formData.email.split('@')[0],
            email: formData.email,
            role: 'Agency Administrator',
            agency: 'StaffingOS Partner Agency',
            provider: 'StaffingOS Sign In',
            token: 'jwt-auth-session-demo',
          })
        );
      } else {
        // Register Flow
        setSuccessMessage(
          `Account created successfully for ${formData.name}! Redirecting to dashboard...`
        );
        localStorage.setItem(
          'staffingos_auth',
          JSON.stringify({
            name: formData.name,
            email: formData.email,
            agency: formData.agencyName || 'StaffingOS Agency Partner',
            role: formData.role || 'Agency Admin',
            provider: 'StaffingOS Direct Registration',
            token: 'jwt-register-session-demo',
          })
        );
      }

      // Smooth redirect to dashboard
      setTimeout(() => {
        navigate('/dashboard', { replace: true });
      }, 700);
    } catch (err) {
      setServerError(err.message || 'An unexpected error occurred. Please try again.');
    }
  };

  // Forgot Password submission
  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    setForgotError('');
    setForgotSuccess('');

    if (!forgotEmail || !/^\S+@\S+\.\S+$/.test(forgotEmail)) {
      setForgotError('Please enter a valid email address.');
      return;
    }

    setForgotSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      setForgotSuccess(`A secure reset link has been dispatched to ${forgotEmail}. Please check your inbox.`);
    } catch (err) {
      setForgotError('Unable to send reset instructions. Please try again.');
    } finally {
      setForgotSubmitting(false);
    }
  };

  const passwordStrength = getPasswordStrength(watchedPassword);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-cover bg-center bg-no-repeat px-4 py-8 md:py-12 relative overflow-hidden">
      {/* 1. Moving Background Image Layer */}
      <div
        style={{ backgroundImage: `url('/backgound_signin.jpg')` }}
        className="absolute inset-0 bg-cover bg-center bg-repeat animate-bg-move z-0"
      />

      {/* Dark Ambient Overlay to maintain contrast */}
      {/* <div className="absolute inset-0 bg-slate-950/45 backdrop-blur-[2px] z-0" /> */}

      {/* Back to Home Button */}
      <div className="max-w-lg w-full mb-4 z-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-white hover:text-[#F6CF72] transition-colors text-sm font-semibold drop-shadow"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to StaffingOS</span>
        </Link>
      </div>

      {/* Main Authentication Card */}
      <div className="max-w-lg w-full bg-white/95 backdrop-blur-md p-6 sm:p-8 md:p-10 rounded-3xl shadow-2xl border border-white/20 space-y-6 relative z-10 transition-all duration-300">
        
        {/* Header with Logo */}
        <div className="text-center space-y-2">
          <Link to="/" className="inline-block transition-transform hover:scale-105">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#253455]">
              Staffing <span className="bg-[#F6CF72] text-[#253455] px-2 py-0.5 rounded-lg shadow-sm">OS</span>
            </h1>
          </Link>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Next-Gen Operating System for High-Growth Staffing Agencies
          </p>
        </div>

        {/* Dynamic Mode Switcher (Sign In vs Register Toggle) */}
        <div className="bg-slate-100 p-1.5 rounded-2xl flex items-center relative border border-slate-200">
          <button
            type="button"
            onClick={() => handleToggleMode('signin')}
            className={`flex-1 py-2.5 text-xs sm:text-sm font-bold rounded-xl transition-all duration-200 flex items-center justify-center gap-1.5 ${
              mode === 'signin'
                ? 'bg-white text-[#253455] shadow-md shadow-slate-200/60 font-extrabold'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <span>Sign In</span>
          </button>

          <button
            type="button"
            onClick={() => handleToggleMode('register')}
            className={`flex-1 py-2.5 text-xs sm:text-sm font-bold rounded-xl transition-all duration-200 flex items-center justify-center gap-1.5 ${
              mode === 'register'
                ? 'bg-white text-[#253455] shadow-md shadow-slate-200/60 font-extrabold'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Sparkles className={`w-3.5 h-3.5 ${mode === 'register' ? 'text-amber-500' : 'text-slate-400'}`} />
            <span>Register</span>
          </button>
        </div>

        {/* Section Heading */}
        <div className="text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            {mode === 'signin' ? 'Welcome Back' : 'Create Your Agency Account'}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            {mode === 'signin'
              ? 'Access your agency dashboard, shifts, and candidate pipeline'
              : 'Start your 14-day full access agency trial. No credit card required.'}
          </p>
        </div>

        {/* Feedback Alerts */}
        {serverError && (
          <div className="bg-rose-50 border border-rose-200 p-3.5 rounded-xl flex items-start gap-2.5 text-xs text-rose-800 animate-in fade-in">
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-600 mt-0.5" />
            <span>{serverError}</span>
          </div>
        )}

        {successMessage && (
          <div className="bg-emerald-50 border border-emerald-200 p-3.5 rounded-xl flex items-start gap-2.5 text-xs text-emerald-800 animate-in fade-in">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
            <span>{successMessage}</span>
          </div>
        )}

        {/* Single Sign-On (Google & Outlook) Section */}
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {/* Google Login Button */}
            <button
              type="button"
              disabled={oauthLoading !== null}
              onClick={() => handleOAuthLogin('google')}
              className="w-full flex items-center justify-center gap-2.5 px-4 py-2.5 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-semibold rounded-xl border border-slate-200 shadow-sm hover:shadow transition-all disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            >
              {oauthLoading === 'google' ? (
                <Loader2 className="w-4 h-4 animate-spin text-slate-500" />
              ) : (
                <GoogleIcon />
              )}
              <span>{mode === 'signin' ? 'Google' : 'Google'}</span>
            </button>

            {/* Outlook / Microsoft Login Button */}
            <button
              type="button"
              disabled={oauthLoading !== null}
              onClick={() => handleOAuthLogin('outlook')}
              className="w-full flex items-center justify-center gap-2.5 px-4 py-2.5 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-semibold rounded-xl border border-slate-200 shadow-sm hover:shadow transition-all disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            >
              {oauthLoading === 'outlook' ? (
                <Loader2 className="w-4 h-4 animate-spin text-slate-500" />
              ) : (
                <OutlookIcon />
              )}
              <span>{mode === 'signin' ? 'Outlook' : 'Outlook'}</span>
            </button>
          </div>

          <div className="relative flex items-center justify-center my-3">
            <div className="border-t border-slate-200 w-full" />
            <span className="bg-white px-3 text-[11px] font-medium text-slate-400 uppercase tracking-wider absolute">
              or continue with email
            </span>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          {/* Register Mode Only: Full Name */}
          {mode === 'register' && (
            <div className="animate-in fade-in duration-200">
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                Full Name <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <User className="h-4 w-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  placeholder="e.g. John Doe"
                  {...register('name', {
                    required: mode === 'register' ? 'Full name is required' : false,
                    minLength: {
                      value: 2,
                      message: 'Name must be at least 2 characters',
                    },
                  })}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#F6CF72] focus:ring-2 focus:ring-[#F6CF72]/20 text-sm transition"
                />
              </div>
              {errors.name && (
                <p className="mt-1 text-xs text-rose-500 font-medium">{errors.name.message}</p>
              )}
            </div>
          )}

          {/* Email Address (Common) */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
              Work Email Address <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <Mail className="h-4 w-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="email"
                placeholder={mode === 'signin' ? 'admin@youragency.com' : 'you@staffingagency.com'}
                {...register('email', {
                  required: 'Email address is required',
                  pattern: {
                    value: /^\S+@\S+\.\S+$/,
                    message: 'Enter a valid email address',
                  },
                })}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#F6CF72] focus:ring-2 focus:ring-[#F6CF72]/20 text-sm transition"
              />
            </div>
            {errors.email && (
              <p className="mt-1 text-xs text-rose-500 font-medium">{errors.email.message}</p>
            )}
          </div>

          {/* Register Mode Only: Agency Name & Role */}
          {mode === 'register' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 animate-in fade-in duration-200">
              {/* Agency / Company */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Agency Name <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Building2 className="h-4 w-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    placeholder="Apex Staffing LLC"
                    {...register('agencyName', {
                      required: mode === 'register' ? 'Agency name is required' : false,
                    })}
                    className="w-full pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#F6CF72] focus:ring-2 focus:ring-[#F6CF72]/20 text-sm transition"
                  />
                </div>
                {errors.agencyName && (
                  <p className="mt-1 text-xs text-rose-500 font-medium">{errors.agencyName.message}</p>
                )}
              </div>

              {/* Role Selector (New Feature) */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Account Type
                </label>
                <div className="relative">
                  <Briefcase className="h-4 w-4 text-slate-400 absolute left-3.5 top-3" />
                  <select
                    {...register('role')}
                    className="w-full pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-[#F6CF72] focus:ring-2 focus:ring-[#F6CF72]/20 text-sm transition cursor-pointer"
                  >
                    <option value="agency_admin">Staffing Agency (Admin)</option>
                    <option value="recruiter">Recruiter / Staffer</option>
                    <option value="enterprise_client">Enterprise Client</option>
                    <option value="talent">Job Seeker / Candidate</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Password (Common) */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
                Password <span className="text-rose-500">*</span>
              </label>
              {mode === 'signin' && (
                <button
                  type="button"
                  onClick={() => setIsForgotModalOpen(true)}
                  className="text-xs text-blue-600 hover:text-blue-800 font-medium hover:underline cursor-pointer"
                >
                  Forgot password?
                </button>
              )}
            </div>
            <div className="relative">
              <Lock className="h-4 w-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                {...register('password', {
                  required: 'Password is required',
                  minLength: {
                    value: 6,
                    message: 'Password must be at least 6 characters',
                  },
                })}
                className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#F6CF72] focus:ring-2 focus:ring-[#F6CF72]/20 text-sm transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-600 transition cursor-pointer"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1 text-xs text-rose-500 font-medium">{errors.password.message}</p>
            )}

            {/* New Feature: Password Strength Indicator (Register Mode Only) */}
            {mode === 'register' && watchedPassword && (
              <div className="mt-2 space-y-1.5 animate-in fade-in">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-500 font-medium">Strength:</span>
                  <span className={`font-bold ${passwordStrength.text}`}>
                    {passwordStrength.label}
                  </span>
                </div>
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden flex gap-1">
                  <div
                    className={`h-full transition-all duration-300 rounded-full ${
                      passwordStrength.score >= 1 ? passwordStrength.color : 'bg-transparent'
                    }`}
                    style={{ width: '25%' }}
                  />
                  <div
                    className={`h-full transition-all duration-300 rounded-full ${
                      passwordStrength.score >= 2 ? passwordStrength.color : 'bg-transparent'
                    }`}
                    style={{ width: '25%' }}
                  />
                  <div
                    className={`h-full transition-all duration-300 rounded-full ${
                      passwordStrength.score >= 3 ? passwordStrength.color : 'bg-transparent'
                    }`}
                    style={{ width: '25%' }}
                  />
                  <div
                    className={`h-full transition-all duration-300 rounded-full ${
                      passwordStrength.score >= 4 ? passwordStrength.color : 'bg-transparent'
                    }`}
                    style={{ width: '25%' }}
                  />
                </div>
                <div className="flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-slate-500 pt-1">
                  <span className={watchedPassword.length >= 8 ? 'text-emerald-600 font-semibold' : ''}>
                    • 8+ chars
                  </span>
                  <span className={/[A-Z]/.test(watchedPassword) ? 'text-emerald-600 font-semibold' : ''}>
                    • Uppercase
                  </span>
                  <span className={/[0-9]/.test(watchedPassword) ? 'text-emerald-600 font-semibold' : ''}>
                    • Number
                  </span>
                  <span className={/[^A-Za-z0-9]/.test(watchedPassword) ? 'text-emerald-600 font-semibold' : ''}>
                    • Special symbol
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Register Mode Only: Confirm Password */}
          {mode === 'register' && (
            <div className="animate-in fade-in duration-200">
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                Confirm Password <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Lock className="h-4 w-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  {...register('confirmPassword', {
                    required: mode === 'register' ? 'Please confirm your password' : false,
                    validate: (value) =>
                      mode !== 'register' || value === watchedPassword || 'Passwords do not match',
                  })}
                  className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#F6CF72] focus:ring-2 focus:ring-[#F6CF72]/20 text-sm transition"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-600 transition cursor-pointer"
                  aria-label="Toggle confirm password visibility"
                >
                  {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="mt-1 text-xs text-rose-500 font-medium">{errors.confirmPassword.message}</p>
              )}
            </div>
          )}

          {/* Sign In Options: Remember Me */}
          {mode === 'signin' && (
            <div className="flex items-center">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 text-[#253455] focus:ring-[#F6CF72]"
                />
                <span className="text-xs font-medium text-slate-600">Remember my work email</span>
              </label>
            </div>
          )}

          {/* Register Options: Terms & Privacy Checkbox */}
          {mode === 'register' && (
            <div className="animate-in fade-in duration-200">
              <label className="flex items-start gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  {...register('terms', {
                    required: mode === 'register' ? 'You must accept the terms and conditions' : false,
                  })}
                  className="w-4 h-4 mt-0.5 rounded border-slate-300 text-[#253455] focus:ring-[#F6CF72]"
                />
                <span className="text-xs text-slate-600">
                  I agree to the{' '}
                  <a href="#" className="text-blue-600 hover:underline">
                    Terms of Service
                  </a>{' '}
                  and{' '}
                  <a href="#" className="text-blue-600 hover:underline">
                    Privacy Policy
                  </a>
                  .
                </span>
              </label>
              {errors.terms && (
                <p className="mt-1 text-xs text-rose-500 font-medium">{errors.terms.message}</p>
              )}
            </div>
          )}

          {/* Submit Action Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex justify-center items-center py-3 px-4 rounded-xl text-sm font-bold text-[#253455] bg-[#F6CF72] hover:bg-[#e8b845] transition-all shadow-md shadow-[#F6CF72]/30 hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer mt-3"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="animate-spin mr-2 h-4 w-4" />
                {mode === 'signin' ? 'Authenticating...' : 'Creating Workspace...'}
              </>
            ) : mode === 'signin' ? (
              'Sign In to Dashboard'
            ) : (
              'Create StaffingOS Account'
            )}
          </button>
        </form>

        {/* Card Footer Toggle Switch */}
        <div className="pt-3 text-center border-t border-slate-100">
          <p className="text-xs text-slate-600">
            {mode === 'signin' ? (
              <>
                Need an account for your agency?{' '}
                <button
                  type="button"
                  onClick={() => handleToggleMode('register')}
                  className="text-amber-600 hover:text-amber-700 font-bold hover:underline cursor-pointer ml-1"
                >
                  Register here
                </button>
              </>
            ) : (
              <>
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => handleToggleMode('signin')}
                  className="text-blue-600 hover:text-blue-700 font-bold hover:underline cursor-pointer ml-1"
                >
                  Sign in
                </button>
              </>
            )}
          </p>

          <p className="text-[11px] text-slate-400 mt-2">
            Enterprise or high-volume agency?{' '}
            <Link to="/#book" className="text-slate-600 hover:underline font-medium">
              Book a Custom Consultation
            </Link>
          </p>
        </div>
      </div>

      {/* New Feature: Forgot Password Modal */}
      {isForgotModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100 relative space-y-4">
            <button
              type="button"
              onClick={() => {
                setIsForgotModalOpen(false);
                setForgotSuccess('');
                setForgotError('');
              }}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center">
                <KeyRound className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">Reset Password</h3>
                <p className="text-xs text-slate-500">
                  We'll send you an encrypted recovery link
                </p>
              </div>
            </div>

            {forgotError && (
              <div className="bg-rose-50 border border-rose-200 p-3 rounded-xl text-xs text-rose-700">
                {forgotError}
              </div>
            )}

            {forgotSuccess && (
              <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-xl text-xs text-emerald-800 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600 mt-0.5" />
                <span>{forgotSuccess}</span>
              </div>
            )}

            {!forgotSuccess ? (
              <form onSubmit={handleForgotSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                    Your Registered Email
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="email"
                      required
                      placeholder="admin@youragency.com"
                      value={forgotEmail}
                      onChange={(e) => setForgotEmail(e.target.value)}
                      className="w-full pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#F6CF72]"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsForgotModalOpen(false)}
                    className="px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={forgotSubmitting}
                    className="px-4 py-2 text-xs font-bold text-[#253455] bg-[#F6CF72] hover:bg-[#e8b845] rounded-lg transition flex items-center gap-1.5 shadow-sm disabled:opacity-60"
                  >
                    {forgotSubmitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                    <span>Send Reset Link</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => setIsForgotModalOpen(false)}
                  className="px-4 py-2 text-xs font-bold text-[#253455] bg-[#F6CF72] hover:bg-[#e8b845] rounded-lg transition shadow-sm"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Signup;
