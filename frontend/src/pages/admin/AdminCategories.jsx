import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { useCategories } from '../../hooks/useCategories';
import api from '../../api/axios';

const emptyCategory = { name: '', description: '', image: '', featured: false };

const AdminCategories = () => {
  const queryClient = useQueryClient();
  const { data: categories = [] } = useCategories();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const { register, handleSubmit, reset } = useForm({ defaultValues: emptyCategory });

  const openNew = () => { reset(emptyCategory); setEditingId(null); setShowForm(true); };
  const openEdit = (cat) => { reset(cat); setEditingId(cat._id); setShowForm(true); };

  const onSubmit = async (formData) => {
    try {
      if (editingId) {
        await api.put(`/categories/${editingId}`, formData);
        toast.success('Category updated');
      } else {
        await api.post('/categories', formData);
        toast.success('Category created');
      }
      queryClient.invalidateQueries({ queryKey: ['categories'] });
      setShowForm(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not save category');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this category?')) return;
    try {
      await api.delete(`/categories/${id}`);
      queryClient.invalidateQueries({ queryKey: ['categories'] });
      toast.success('Category deleted');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not delete category');
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-bold text-navy-900 dark:text-white">Categories</h1>
        <button onClick={openNew} className="flex items-center gap-2 h-10 px-4 rounded-full bg-navy-900 dark:bg-gold-500 text-white dark:text-navy-900 text-sm font-semibold">
          <Plus size={15} /> Add Category
        </button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {categories.map((cat) => (
          <div key={cat._id} className="bg-white dark:bg-navy-800 rounded-xl2 border border-navy-900/5 dark:border-white/10 overflow-hidden">
            <img src={cat.image} alt={cat.name} className="h-32 w-full object-cover" />
            <div className="p-4">
              <p className="font-semibold text-navy-900 dark:text-white">{cat.name}</p>
              <p className="text-xs text-navy-900/40 dark:text-white/40 mb-3">{cat.productCount} products</p>
              <div className="flex gap-3">
                <button onClick={() => openEdit(cat)} className="flex items-center gap-1 text-xs text-navy-900/60 dark:text-white/60 hover:text-gold-500"><Pencil size={13} /> Edit</button>
                <button onClick={() => handleDelete(cat._id)} className="flex items-center gap-1 text-xs text-red-500"><Trash2 size={13} /> Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showForm && (
        <form onSubmit={handleSubmit(onSubmit)} className="bg-white dark:bg-navy-800 rounded-xl2 p-6 border border-navy-900/5 dark:border-white/10 space-y-4 max-w-lg">
          <h3 className="font-semibold text-navy-900 dark:text-white">{editingId ? 'Edit Category' : 'New Category'}</h3>
          <input {...register('name', { required: true })} placeholder="Category name" className="w-full h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-900 dark:text-white text-sm" />
          <input {...register('image', { required: true })} placeholder="Image URL" className="w-full h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-900 dark:text-white text-sm" />
          <textarea {...register('description')} rows={3} placeholder="Description" className="w-full px-4 py-3 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-900 dark:text-white text-sm resize-none" />
          <label className="flex items-center gap-2 text-sm text-navy-900/70 dark:text-white/70">
            <input type="checkbox" {...register('featured')} className="rounded" /> Featured category
          </label>
          <div className="flex gap-3">
            <button type="button" onClick={() => setShowForm(false)} className="h-11 px-6 rounded-full border border-navy-900/15 dark:border-white/15 text-navy-900 dark:text-white text-sm font-semibold">Cancel</button>
            <button type="submit" className="h-11 px-6 rounded-full bg-navy-900 dark:bg-gold-500 text-white dark:text-navy-900 text-sm font-semibold">Save</button>
          </div>
        </form>
      )}
    </div>
  );
};

export default AdminCategories;
