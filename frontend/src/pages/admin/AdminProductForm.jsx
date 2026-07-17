import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm, useFieldArray } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Plus, Trash2, ChevronLeft } from 'lucide-react';
import api from '../../api/axios';
import { useCategories } from '../../hooks/useCategories';

const AdminProductForm = () => {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();
  const { data: categories = [] } = useCategories();
  const [loading, setLoading] = useState(false);

  const { register, control, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: {
      name: '', brand: '', category: '', sku: '', description: '',
      price: '', oldPrice: '', stock: '', images: [{ value: '' }, { value: '' }],
      features: [{ value: '' }],
      isFeatured: false, isBestSeller: false, isNewArrival: false, isFlashSale: false
    }
  });

  const imageFields = useFieldArray({ control, name: 'images' });
  const featureFields = useFieldArray({ control, name: 'features' });

  useEffect(() => {
    if (!isEdit) return;
    setLoading(true);
    api.get(`/products/${id}`).then(({ data }) => {
      const p = data.product;
      reset({
        name: p.name, brand: p.brand, category: p.category?._id, sku: p.sku, description: p.description,
        price: p.price, oldPrice: p.oldPrice || '', stock: p.stock,
        images: p.images.map((img) => ({ value: img })),
        features: (p.features?.length ? p.features : ['']).map((f) => ({ value: f })),
        isFeatured: p.isFeatured, isBestSeller: p.isBestSeller, isNewArrival: p.isNewArrival, isFlashSale: p.isFlashSale
      });
    }).finally(() => setLoading(false));
  }, [id]);

  const onSubmit = async (formData) => {
    setLoading(true);
    try {
      const payload = {
        ...formData,
        price: Number(formData.price),
        oldPrice: formData.oldPrice ? Number(formData.oldPrice) : 0,
        stock: Number(formData.stock),
        images: formData.images.map((i) => i.value).filter(Boolean),
        features: formData.features.map((f) => f.value).filter(Boolean)
      };

      if (isEdit) {
        await api.put(`/products/${id}`, payload);
        toast.success('Product updated');
      } else {
        await api.post('/products', payload);
        toast.success('Product created');
      }
      navigate('/admin/products');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not save product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl">
      <button onClick={() => navigate('/admin/products')} className="flex items-center gap-1 text-sm text-navy-900/50 dark:text-white/50 hover:text-gold-500 mb-4">
        <ChevronLeft size={15} /> Back to products
      </button>
      <h1 className="font-display text-2xl font-bold text-navy-900 dark:text-white mb-6">{isEdit ? 'Edit Product' : 'Add New Product'}</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="bg-white dark:bg-navy-800 rounded-xl2 p-6 border border-navy-900/5 dark:border-white/10 space-y-4">
          <h3 className="font-semibold text-navy-900 dark:text-white">Basic Information</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <input {...register('name', { required: true })} placeholder="Product name" className="w-full h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-900 dark:text-white text-sm" />
              {errors.name && <p className="text-xs text-red-500 mt-1">Required</p>}
            </div>
            <input {...register('brand', { required: true })} placeholder="Brand" className="w-full h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-900 dark:text-white text-sm" />
            <select {...register('category', { required: true })} className="w-full h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-900 dark:text-white text-sm">
              <option value="">Select category</option>
              {categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
            </select>
            <input {...register('sku', { required: true })} placeholder="SKU" className="w-full h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-900 dark:text-white text-sm" />
          </div>
          <textarea {...register('description', { required: true })} rows={4} placeholder="Description" className="w-full px-4 py-3 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-900 dark:text-white text-sm resize-none" />
        </div>

        <div className="bg-white dark:bg-navy-800 rounded-xl2 p-6 border border-navy-900/5 dark:border-white/10 space-y-4">
          <h3 className="font-semibold text-navy-900 dark:text-white">Pricing &amp; Inventory</h3>
          <div className="grid sm:grid-cols-3 gap-4">
            <input {...register('price', { required: true })} type="number" step="0.01" placeholder="Price ($)" className="h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-900 dark:text-white text-sm" />
            <input {...register('oldPrice')} type="number" step="0.01" placeholder="Old price (optional)" className="h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-900 dark:text-white text-sm" />
            <input {...register('stock', { required: true })} type="number" placeholder="Stock quantity" className="h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-900 dark:text-white text-sm" />
          </div>
        </div>

        <div className="bg-white dark:bg-navy-800 rounded-xl2 p-6 border border-navy-900/5 dark:border-white/10 space-y-3">
          <h3 className="font-semibold text-navy-900 dark:text-white">Images (URLs)</h3>
          {imageFields.fields.map((field, i) => (
            <div key={field.id} className="flex gap-2">
              <input {...register(`images.${i}.value`)} placeholder="https://images.unsplash.com/..." className="flex-1 h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-900 dark:text-white text-sm" />
              <button type="button" onClick={() => imageFields.remove(i)} className="p-2.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 text-red-500"><Trash2 size={16} /></button>
            </div>
          ))}
          <button type="button" onClick={() => imageFields.append({ value: '' })} className="flex items-center gap-1 text-sm text-gold-600 dark:text-gold-400"><Plus size={14} /> Add image URL</button>
        </div>

        <div className="bg-white dark:bg-navy-800 rounded-xl2 p-6 border border-navy-900/5 dark:border-white/10 space-y-3">
          <h3 className="font-semibold text-navy-900 dark:text-white">Features</h3>
          {featureFields.fields.map((field, i) => (
            <div key={field.id} className="flex gap-2">
              <input {...register(`features.${i}.value`)} placeholder="Feature description" className="flex-1 h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-900 dark:text-white text-sm" />
              <button type="button" onClick={() => featureFields.remove(i)} className="p-2.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 text-red-500"><Trash2 size={16} /></button>
            </div>
          ))}
          <button type="button" onClick={() => featureFields.append({ value: '' })} className="flex items-center gap-1 text-sm text-gold-600 dark:text-gold-400"><Plus size={14} /> Add feature</button>
        </div>

        <div className="bg-white dark:bg-navy-800 rounded-xl2 p-6 border border-navy-900/5 dark:border-white/10">
          <h3 className="font-semibold text-navy-900 dark:text-white mb-3">Visibility Flags</h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              ['isFeatured', 'Featured'], ['isBestSeller', 'Best Seller'], ['isNewArrival', 'New Arrival'], ['isFlashSale', 'Flash Sale']
            ].map(([key, label]) => (
              <label key={key} className="flex items-center gap-2 text-sm text-navy-900/70 dark:text-white/70">
                <input type="checkbox" {...register(key)} className="rounded" /> {label}
              </label>
            ))}
          </div>
        </div>

        <div className="flex gap-3">
          <button type="button" onClick={() => navigate('/admin/products')} className="h-12 px-6 rounded-full border border-navy-900/15 dark:border-white/15 text-navy-900 dark:text-white text-sm font-semibold">Cancel</button>
          <button type="submit" disabled={loading} className="h-12 px-8 rounded-full bg-navy-900 dark:bg-gold-500 text-white dark:text-navy-900 text-sm font-semibold disabled:opacity-60">
            {loading ? 'Saving...' : isEdit ? 'Save Changes' : 'Create Product'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminProductForm;
