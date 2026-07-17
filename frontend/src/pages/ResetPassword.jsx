import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import api from '../api/axios';

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  const password = watch('password');

  const onSubmit = async (formData) => {
    setLoading(true);
    try {
      await api.put(`/auth/reset-password/${token}`, { password: formData.password });
      toast.success('Password reset successfully. Please sign in.');
      navigate('/login');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Reset link is invalid or has expired');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        <h1 className="font-display text-2xl font-bold text-navy-900 dark:text-white text-center mb-2">Set a new password</h1>
        <p className="text-center text-navy-900/50 dark:text-white/50 text-sm mb-8">Choose a strong password you haven&apos;t used before.</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <input
              type="password"
              placeholder="New password"
              {...register('password', { required: true, minLength: { value: 6, message: 'At least 6 characters' } })}
              className="w-full h-12 px-4 rounded-xl border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm"
            />
            {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password.message}</p>}
          </div>
          <div>
            <input
              type="password"
              placeholder="Confirm new password"
              {...register('confirmPassword', { validate: (v) => v === password || 'Passwords do not match' })}
              className="w-full h-12 px-4 rounded-xl border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm"
            />
            {errors.confirmPassword && <p className="text-xs text-red-500 mt-1">{errors.confirmPassword.message}</p>}
          </div>
          <button type="submit" disabled={loading} className="w-full h-12 rounded-full bg-navy-900 dark:bg-gold-500 text-white dark:text-navy-900 font-semibold text-sm disabled:opacity-60">
            {loading ? 'Resetting...' : 'Reset Password'}
          </button>
        </form>

        <p className="text-center text-sm text-navy-900/50 dark:text-white/50 mt-6">
          <Link to="/login" className="text-gold-600 dark:text-gold-400 hover:underline">Back to sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default ResetPassword;
