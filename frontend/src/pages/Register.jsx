import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';
import { registerUser, clearAuthError } from '../store/slices/authSlice';

const Register = () => {
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { status } = useSelector((s) => s.auth);
  const [showPassword, setShowPassword] = useState(false);
  const password = watch('password');

  const onSubmit = async (formData) => {
    dispatch(clearAuthError());
    try {
      await dispatch(registerUser(formData)).unwrap();
      toast.success('Account created! Welcome to ShopNest.');
      navigate('/');
    } catch (err) {
      toast.error(err || 'Registration failed');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        <h1 className="font-display text-3xl font-bold text-navy-900 dark:text-white text-center mb-2">Create your account</h1>
        <p className="text-center text-navy-900/50 dark:text-white/50 text-sm mb-8">Join ShopNest for faster checkout and order tracking</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <input
              type="text"
              placeholder="Full name"
              {...register('name', { required: 'Name is required' })}
              className="w-full h-12 px-4 rounded-xl border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40"
            />
            {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
          </div>

          <div>
            <input
              type="email"
              placeholder="Email address"
              {...register('email', { required: 'Email is required' })}
              className="w-full h-12 px-4 rounded-xl border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40"
            />
            {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <input
              type="tel"
              placeholder="Phone number (optional)"
              {...register('phone')}
              className="w-full h-12 px-4 rounded-xl border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40"
            />
          </div>

          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'At least 6 characters' } })}
              className="w-full h-12 px-4 pr-11 rounded-xl border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40"
            />
            <button type="button" onClick={() => setShowPassword((v) => !v)} className="absolute right-4 top-1/2 -translate-y-1/2 text-navy-900/40 dark:text-white/40">
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
            {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password.message}</p>}
          </div>

          <div>
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Confirm password"
              {...register('confirmPassword', {
                required: 'Please confirm your password',
                validate: (v) => v === password || 'Passwords do not match'
              })}
              className="w-full h-12 px-4 rounded-xl border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40"
            />
            {errors.confirmPassword && <p className="text-xs text-red-500 mt-1">{errors.confirmPassword.message}</p>}
          </div>

          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full h-12 rounded-full bg-navy-900 dark:bg-gold-500 text-white dark:text-navy-900 font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-60"
          >
            {status === 'loading' ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-sm text-navy-900/50 dark:text-white/50 mt-6">
          Already have an account? <Link to="/login" className="text-gold-600 dark:text-gold-400 font-medium hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
