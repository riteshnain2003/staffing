import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, AlertCircle, Loader2, ArrowLeft } from 'lucide-react';
import backimg from "../../public/backgound_signin.jpg"

const SignIn = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState('');
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (formData) => {
    setServerError('');

   
  };

  return (
    
    <div  
    className="min-h-screen flex flex-col items-center justify-center  bg-cover bg-center bg-no-repeat px-4 py-12 relative overflow-hidden">

        {/* 1. MOVING BACKGROUND IMAGE LAYER (Added here) */}
      <div
        style={{ backgroundImage: `url('/backgound_signin.jpg')` }}
        className="absolute inset-0 bg-cover bg-center bg-no-repeat animate-bg-move z-0"
      />

      {/* Background ambient lighting

      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[500px] bg-gradient-to-tr from-[#F6CF72]/10 via-[#253455]/40 to-transparent blur-3xl pointer-events-none rounded-full" />

      {/* Back to Home Button */}
      <div className="max-w-md w-full mb-6 z-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-white text-bold   p-1 rounded hover:text-[#F6CF72] transition-colors text-md font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to StaffingOS</span>
        </Link>
      </div>

      {/* Login Card */}
      <div className="max-w-md w-full bg-white p-8 md:p-10 rounded-2xl shadow-2xl border border-white/10 space-y-6 relative z-10 backdrop-blur-sm">
        
        {/* Header */}
        <div className="text-center">
          <Link to="/" className="inline-block mb-4 ">
            {/* <img
              src="/logo-white.png"
              alt="StaffingOS"
              className="h-9 w-auto mx-auto object-contain"
            /> */}
            <h1 className='text-4xl  font-bold'>Staffing <span className='bg-yellow-300 rounded p-1'>Os</span></h1>
          </Link>
          
        </div>
        <h2 className="text-2xl font-bold text-black tracking-tight">
            Admin
          </h2>

        {/* Server Error Message */}
        {serverError && (
          <div className="bg-red-500/10 border border-red-500/30 p-3.5 rounded-xl flex items-center gap-2 text-sm text-red-200">
            <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
            <span>{serverError}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          {/* Email */}
          <div>
            <label className="block text-xs font-semibold text-black/80 uppercase tracking-wider mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="h-5 w-5 text-black absolute left-3.5 top-3" />
              <input
                type="email"
                placeholder="admin@youragency.com"
                {...register('email', {
                  required: 'Email is required',
                  pattern: {
                    value: /^\S+@\S+\.\S+$/,
                    message: 'Enter a valid email address',
                  },
                })}
                className="w-full pl-11 pr-4 py-2.5 bg-black/5 border border-black/15 rounded-xl text-black placeholder-black focus:outline-none focus:border-[#F6CF72] focus:ring-1 focus:ring-[#F6CF72] text-sm transition"
              />
            </div>
            {errors.email && (
              <p className="mt-1.5 text-xs text-red-400 font-medium">{errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-semibold text-black/80 uppercase tracking-wider">
                Password
              </label>
              <a href="#" className="text-xs text-blue-400 hover:underline">
                Forgot password?
              </a>
            </div>
            <div className="relative">
              <Lock className="h-5 w-5 text-black absolute left-3.5 top-3" />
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
                className="w-full pl-11 pr-11 py-2.5 bg-white/5 border border-black/15 rounded-xl text-black placeholder-black focus:outline-none focus:border-[#F6CF72] focus:ring-1 focus:ring-[#F6CF72] text-sm transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-3 text-black/70 hover:text-black transition"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1.5 text-xs text-red-400 font-medium">{errors.password.message}</p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex justify-center items-center py-3 px-4 rounded-xl text-sm font-bold text-[#253455] bg-[#F6CF72] hover:bg-[#e8b845] transition shadow-lg shadow-[#F6CF72]/20 disabled:opacity-60 disabled:cursor-not-allowed mt-2"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="animate-spin mr-2 h-4 w-4" />
                Signing in...
              </>
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        {/* Footer info */}
        <div className="pt-2 text-center border-t border-white/10">
          <p className="flex justify-around text-xs text-black">
            Need an account?{' '}
            <Link to="/#book" className="text-yellow-400 hover:underline font-semibold">
              Book a consultation
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
