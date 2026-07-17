import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { updateProfile } from '../store/slices/authSlice';
import api from '../api/axios';

const Profile = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((s) => s.auth);
  const profileForm = useForm({ defaultValues: { name: user?.name, phone: user?.phone || '' } });
  const passwordForm = useForm();

  const onProfileSubmit = async (formData) => {
    try {
      await dispatch(updateProfile(formData)).unwrap();
      toast.success('Profile updated');
    } catch (err) {
      toast.error(err || 'Could not update profile');
    }
  };

  const onPasswordSubmit = async (formData) => {
    if (formData.newPassword !== formData.confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }
    try {
      await api.put('/auth/change-password', { currentPassword: formData.currentPassword, newPassword: formData.newPassword });
      toast.success('Password changed successfully');
      passwordForm.reset();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not change password');
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="font-display text-3xl font-bold text-navy-900 dark:text-white mb-8">Profile Settings</h1>

      <div className="p-6 rounded-xl2 border border-navy-900/10 dark:border-white/10 mb-8">
        <h3 className="font-semibold text-navy-900 dark:text-white mb-4">Personal Information</h3>
        <form onSubmit={profileForm.handleSubmit(onProfileSubmit)} className="space-y-4">
          <div>
            <label className="block text-xs text-navy-900/50 dark:text-white/50 mb-1">Full Name</label>
            <input {...profileForm.register('name')} className="w-full h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm" />
          </div>
          <div>
            <label className="block text-xs text-navy-900/50 dark:text-white/50 mb-1">Email</label>
            <input value={user?.email} disabled className="w-full h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 bg-navy-900/5 dark:bg-white/5 dark:text-white/50 text-sm" />
          </div>
          <div>
            <label className="block text-xs text-navy-900/50 dark:text-white/50 mb-1">Phone</label>
            <input {...profileForm.register('phone')} className="w-full h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm" />
          </div>
          <button type="submit" className="h-11 px-6 rounded-full bg-navy-900 dark:bg-gold-500 text-white dark:text-navy-900 text-sm font-semibold">Save Changes</button>
        </form>
      </div>

      <div className="p-6 rounded-xl2 border border-navy-900/10 dark:border-white/10">
        <h3 className="font-semibold text-navy-900 dark:text-white mb-4">Change Password</h3>
        <form onSubmit={passwordForm.handleSubmit(onPasswordSubmit)} className="space-y-4">
          <input type="password" placeholder="Current password" {...passwordForm.register('currentPassword', { required: true })} className="w-full h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm" />
          <input type="password" placeholder="New password" {...passwordForm.register('newPassword', { required: true, minLength: 6 })} className="w-full h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm" />
          <input type="password" placeholder="Confirm new password" {...passwordForm.register('confirmPassword', { required: true })} className="w-full h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm" />
          <button type="submit" className="h-11 px-6 rounded-full bg-navy-900 dark:bg-gold-500 text-white dark:text-navy-900 text-sm font-semibold">Update Password</button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
