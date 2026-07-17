import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Mail } from 'lucide-react';
import api from '../api/axios';

const ForgotPassword = () => {
  const { register, handleSubmit } = useForm();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (formData) => {
    setLoading(true);
    try {
      await api.post('/auth/forgot-password', formData);
      setSubmitted(true);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md text-center">
        <div className="h-14 w-14 rounded-full bg-gold-500/10 flex items-center justify-center mx-auto mb-6">
          <Mail size={22} className="text-gold-600 dark:text-gold-400" />
        </div>
        <h1 className="font-display text-2xl font-bold text-navy-900 dark:text-white mb-2">Reset your password</h1>

        {submitted ? (
          <p className="text-navy-900/60 dark:text-white/60 text-sm">
            If an account with that email exists, we&apos;ve sent a password reset link. Please check your inbox.
          </p>
        ) : (
          <>
            <p className="text-navy-900/50 dark:text-white/50 text-sm mb-8">Enter your email and we&apos;ll send you a link to reset your password.</p>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 text-left">
              <input
                type="email"
                placeholder="Email address"
                required
                {...register('email', { required: true })}
                className="w-full h-12 px-4 rounded-xl border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm"
              />
              <button type="submit" disabled={loading} className="w-full h-12 rounded-full bg-navy-900 dark:bg-gold-500 text-white dark:text-navy-900 font-semibold text-sm disabled:opacity-60">
                {loading ? 'Sending...' : 'Send Reset Link'}
              </button>
            </form>
          </>
        )}

        <p className="text-sm text-navy-900/50 dark:text-white/50 mt-6">
          <Link to="/login" className="text-gold-600 dark:text-gold-400 hover:underline">Back to sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;
