import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Plus, Trash2, Pencil, MapPin } from 'lucide-react';
import api from '../api/axios';

const emptyAddress = { label: 'Home', fullName: '', phone: '', street: '', city: '', state: '', postalCode: '', country: 'Cameroon', isDefault: false };

const Addresses = () => {
  const queryClient = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const { register, handleSubmit, reset } = useForm({ defaultValues: emptyAddress });

  const { data: addresses = [] } = useQuery({
    queryKey: ['addresses'],
    queryFn: async () => {
      const { data } = await api.get('/auth/addresses');
      return data.addresses;
    }
  });

  const openNewForm = () => {
    reset(emptyAddress);
    setEditingId(null);
    setShowForm(true);
  };

  const openEditForm = (addr) => {
    reset(addr);
    setEditingId(addr._id);
    setShowForm(true);
  };

  const onSubmit = async (formData) => {
    try {
      if (editingId) {
        await api.put(`/auth/addresses/${editingId}`, formData);
        toast.success('Address updated');
      } else {
        await api.post('/auth/addresses', formData);
        toast.success('Address added');
      }
      queryClient.invalidateQueries({ queryKey: ['addresses'] });
      setShowForm(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not save address');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this address?')) return;
    try {
      await api.delete(`/auth/addresses/${id}`);
      queryClient.invalidateQueries({ queryKey: ['addresses'] });
      toast.success('Address deleted');
    } catch {
      toast.error('Could not delete address');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-3xl font-bold text-navy-900 dark:text-white">Saved Addresses</h1>
        <button onClick={openNewForm} className="flex items-center gap-2 h-10 px-4 rounded-full bg-navy-900 dark:bg-gold-500 text-white dark:text-navy-900 text-sm font-semibold">
          <Plus size={15} /> Add Address
        </button>
      </div>

      {addresses.length === 0 && !showForm && (
        <div className="text-center py-16">
          <MapPin size={40} className="mx-auto text-navy-900/20 dark:text-white/20 mb-4" />
          <p className="text-navy-900/60 dark:text-white/60">No saved addresses yet.</p>
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-4 mb-8">
        {addresses.map((addr) => (
          <div key={addr._id} className="p-5 rounded-xl2 border border-navy-900/10 dark:border-white/10 relative">
            {addr.isDefault && <span className="absolute top-4 right-4 text-xs bg-gold-500/10 text-gold-700 dark:text-gold-400 px-2 py-0.5 rounded-full">Default</span>}
            <p className="font-semibold text-sm text-navy-900 dark:text-white mb-1">{addr.label}</p>
            <p className="text-sm text-navy-900/60 dark:text-white/60">
              {addr.fullName}<br />{addr.street}<br />{addr.city}, {addr.state} {addr.postalCode}<br />{addr.country}<br />{addr.phone}
            </p>
            <div className="flex gap-3 mt-4">
              <button onClick={() => openEditForm(addr)} className="flex items-center gap-1 text-xs text-navy-900/60 dark:text-white/60 hover:text-gold-500"><Pencil size={13} /> Edit</button>
              <button onClick={() => handleDelete(addr._id)} className="flex items-center gap-1 text-xs text-red-500 hover:text-red-600"><Trash2 size={13} /> Delete</button>
            </div>
          </div>
        ))}
      </div>

      {showForm && (
        <form onSubmit={handleSubmit(onSubmit)} className="p-6 rounded-xl2 border border-navy-900/10 dark:border-white/10 space-y-4">
          <h3 className="font-semibold text-navy-900 dark:text-white">{editingId ? 'Edit Address' : 'New Address'}</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <input {...register('label')} placeholder="Label (e.g. Home, Office)" className="h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm" />
            <input {...register('fullName', { required: true })} placeholder="Full name" className="h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm" />
          </div>
          <input {...register('phone', { required: true })} placeholder="Phone" className="w-full h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm" />
          <input {...register('street', { required: true })} placeholder="Street address" className="w-full h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm" />
          <div className="grid sm:grid-cols-3 gap-4">
            <input {...register('city', { required: true })} placeholder="City" className="h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm" />
            <input {...register('state', { required: true })} placeholder="State" className="h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm" />
            <input {...register('postalCode')} placeholder="Postal code" className="h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm" />
          </div>
          <input {...register('country', { required: true })} placeholder="Country" className="w-full h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm" />
          <label className="flex items-center gap-2 text-sm text-navy-900/70 dark:text-white/70">
            <input type="checkbox" {...register('isDefault')} className="rounded" /> Set as default address
          </label>
          <div className="flex gap-3">
            <button type="button" onClick={() => setShowForm(false)} className="h-11 px-6 rounded-full border border-navy-900/15 dark:border-white/15 text-navy-900 dark:text-white text-sm font-semibold">Cancel</button>
            <button type="submit" className="h-11 px-6 rounded-full bg-navy-900 dark:bg-gold-500 text-white dark:text-navy-900 text-sm font-semibold">Save Address</button>
          </div>
        </form>
      )}
    </div>
  );
};

export default Addresses;
