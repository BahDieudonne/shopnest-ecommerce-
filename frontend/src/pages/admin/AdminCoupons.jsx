import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Plus, Trash2 } from 'lucide-react';
import api from '../../api/axios';

const emptyCoupon = { code: '', description: '', discountType: 'percentage', discountValue: '', minPurchase: 0, maxDiscount: '', usageLimit: '', expiresAt: '' };

const AdminCoupons = () => {
  const queryClient = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const { register, handleSubmit, reset, watch } = useForm({ defaultValues: emptyCoupon });
  const discountType = watch('discountType');

  const { data: coupons = [], isLoading } = useQuery({
    queryKey: ['admin-coupons'],
    queryFn: async () => (await api.get('/coupons')).data.coupons
  });

  const onSubmit = async (formData) => {
    try {
      const payload = {
        ...formData,
        discountValue: Number(formData.discountValue),
        minPurchase: Number(formData.minPurchase) || 0,
        maxDiscount: formData.maxDiscount ? Number(formData.maxDiscount) : null,
        usageLimit: formData.usageLimit ? Number(formData.usageLimit) : null
      };
      await api.post('/coupons', payload);
      toast.success('Coupon created');
      queryClient.invalidateQueries({ queryKey: ['admin-coupons'] });
      reset(emptyCoupon);
      setShowForm(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not create coupon');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this coupon?')) return;
    try {
      await api.delete(`/coupons/${id}`);
      queryClient.invalidateQueries({ queryKey: ['admin-coupons'] });
      toast.success('Coupon deleted');
    } catch {
      toast.error('Could not delete coupon');
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-bold text-navy-900 dark:text-white">Coupons</h1>
        <button onClick={() => setShowForm((v) => !v)} className="flex items-center gap-2 h-10 px-4 rounded-full bg-navy-900 dark:bg-gold-500 text-white dark:text-navy-900 text-sm font-semibold">
          <Plus size={15} /> {showForm ? 'Cancel' : 'Create Coupon'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit(onSubmit)} className="bg-white dark:bg-navy-800 rounded-xl2 p-6 border border-navy-900/5 dark:border-white/10 space-y-4 mb-8 max-w-xl">
          <div className="grid sm:grid-cols-2 gap-4">
            <input {...register('code', { required: true })} placeholder="Coupon code (e.g. SAVE20)" className="h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-900 dark:text-white text-sm uppercase" />
            <select {...register('discountType')} className="h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-900 dark:text-white text-sm">
              <option value="percentage">Percentage Off</option>
              <option value="fixed">Fixed Amount Off</option>
            </select>
          </div>
          <input {...register('description')} placeholder="Description" className="w-full h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-900 dark:text-white text-sm" />
          <div className="grid sm:grid-cols-2 gap-4">
            <input {...register('discountValue', { required: true })} type="number" placeholder={discountType === 'percentage' ? 'Discount %' : 'Discount $'} className="h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-900 dark:text-white text-sm" />
            <input {...register('minPurchase')} type="number" placeholder="Minimum purchase ($)" className="h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-900 dark:text-white text-sm" />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <input {...register('maxDiscount')} type="number" placeholder="Max discount cap (optional)" className="h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-900 dark:text-white text-sm" />
            <input {...register('usageLimit')} type="number" placeholder="Usage limit (optional)" className="h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-900 dark:text-white text-sm" />
          </div>
          <input {...register('expiresAt', { required: true })} type="date" className="w-full h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-900 dark:text-white text-sm" />
          <button type="submit" className="h-11 px-6 rounded-full bg-navy-900 dark:bg-gold-500 text-white dark:text-navy-900 text-sm font-semibold">Create Coupon</button>
        </form>
      )}

      <div className="bg-white dark:bg-navy-800 rounded-xl2 border border-navy-900/5 dark:border-white/10 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-navy-900/10 dark:border-white/10 text-left text-navy-900/50 dark:text-white/50">
              <th className="p-4">Code</th>
              <th className="p-4">Discount</th>
              <th className="p-4">Usage</th>
              <th className="p-4">Expires</th>
              <th className="p-4">Status</th>
              <th className="p-4"></th>
            </tr>
          </thead>
          <tbody>
            {isLoading && <tr><td colSpan={6} className="p-8 text-center text-navy-900/40 dark:text-white/40">Loading coupons...</td></tr>}
            {coupons.map((c) => (
              <tr key={c._id} className="border-b border-navy-900/5 dark:border-white/5 last:border-0">
                <td className="p-4 font-mono font-semibold text-navy-900 dark:text-white">{c.code}</td>
                <td className="p-4 text-navy-900/70 dark:text-white/70">{c.discountType === 'percentage' ? `${c.discountValue}%` : `$${c.discountValue}`}</td>
                <td className="p-4 text-navy-900/50 dark:text-white/50">{c.usedCount}{c.usageLimit ? ` / ${c.usageLimit}` : ''}</td>
                <td className="p-4 text-navy-900/50 dark:text-white/50">{new Date(c.expiresAt).toLocaleDateString()}</td>
                <td className="p-4">
                  <span className={`text-xs px-2 py-1 rounded-full ${new Date(c.expiresAt) > new Date() && c.active ? 'bg-green-50 text-green-600 dark:bg-green-500/10' : 'bg-red-50 text-red-600 dark:bg-red-500/10'}`}>
                    {new Date(c.expiresAt) > new Date() && c.active ? 'Active' : 'Expired'}
                  </span>
                </td>
                <td className="p-4">
                  <button onClick={() => handleDelete(c._id)} className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 text-red-500"><Trash2 size={15} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminCoupons;
