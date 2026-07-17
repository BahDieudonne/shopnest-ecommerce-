import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';
import { loginUser, clearAuthError } from '../store/slices/authSlice';

const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { status } = useSelector((s) => s.auth);
  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = async (formData) => {
    dispatch(clearAuthError());
    try {
      await dispatch(loginUser(formData)).unwrap();
      toast.success('Welcome back!');
      navigate(location.state?.from?.pathname || '/');
    } catch (err) {
      toast.error(err || 'Login failed');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        <h1 className="font-display text-3xl font-bold text-navy-900 dark:text-white text-center mb-2">Welcome back</h1>
        <p className="text-center text-navy-900/50 dark:text-white/50 text-sm mb-8">Sign in to continue to ShopNest</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <input
              type="email"
              placeholder="Email address"
              {...register('email', { required: 'Email is required' })}
              className="w-full h-12 px-4 rounded-xl border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40"
            />
            {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
          </div>

          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              {...register('password', { required: 'Password is required' })}
              className="w-full h-12 px-4 pr-11 rounded-xl border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40"
            />
            <button type="button" onClick={() => setShowPassword((v) => !v)} className="absolute right-4 top-1/2 -translate-y-1/2 text-navy-900/40 dark:text-white/40">
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
            {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password.message}</p>}
          </div>

          <div className="flex justify-end">
            <Link to="/forgot-password" className="text-sm text-gold-600 dark:text-gold-400 hover:underline">Forgot password?</Link>
          </div>

          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full h-12 rounded-full bg-navy-900 dark:bg-gold-500 text-white dark:text-navy-900 font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-60"
          >
            {status === 'loading' ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="text-center text-sm text-navy-900/50 dark:text-white/50 mt-6">
          Don&apos;t have an account? <Link to="/register" className="text-gold-600 dark:text-gold-400 font-medium hover:underline">Create one</Link>
        </p>

        <div className="mt-8 p-4 rounded-xl bg-navy-900/5 dark:bg-white/5 text-xs text-navy-900/50 dark:text-white/50">
          <p className="font-semibold mb-1">Demo credentials</p>
          <p>Admin: admin@shopnest.com / Admin@12345</p>
          <p>Customer: amara.nkeng@example.com / Customer@123</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
