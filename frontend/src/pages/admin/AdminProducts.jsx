import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { Plus, Search, Pencil, Trash2, Filter } from 'lucide-react';
import api from '../../api/axios';
import { useCategories } from '../../hooks/useCategories';

const AdminProducts = () => {
  const queryClient = useQueryClient();
  const { data: categories = [] } = useCategories();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [selected, setSelected] = useState([]);
  const [page, setPage] = useState(1);

  const { data, isLoading } = useQuery({
    queryKey: ['admin-products', search, categoryFilter, page],
    queryFn: async () => {
      const params = { limit: 15, page };
      if (search) params.keyword = search;
      if (categoryFilter) params.category = categoryFilter;
      const { data } = await api.get('/products', { params });
      return data;
    },
    keepPreviousData: true
  });

  const toggleSelect = (id) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleSelectAll = () => {
    const ids = data?.products.map((p) => p._id) || [];
    setSelected(selected.length === ids.length ? [] : ids);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product? This cannot be undone.')) return;
    try {
      await api.delete(`/products/${id}`);
      toast.success('Product deleted');
      queryClient.invalidateQueries({ queryKey: ['admin-products'] });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not delete product');
    }
  };

  const handleBulkDelete = async () => {
    if (selected.length === 0) return;
    if (!window.confirm(`Delete ${selected.length} product(s)? This cannot be undone.`)) return;
    try {
      await api.post('/products/bulk-delete', { ids: selected });
      toast.success(`${selected.length} product(s) deleted`);
      setSelected([]);
      queryClient.invalidateQueries({ queryKey: ['admin-products'] });
    } catch (err) {
      toast.error('Bulk delete failed');
    }
  };

  const handleBulkDiscount = async () => {
    const pct = window.prompt('Apply what discount percentage to selected products? (e.g. 15)');
    if (!pct || isNaN(pct)) return;
    try {
      // Fetch current prices to compute oldPrice/discount per product would need per-item calls;
      // for simplicity we apply a flat discountPercentage-only informational update here.
      await api.post('/products/bulk-update', { ids: selected, update: { discountPercentage: Number(pct) } });
      toast.success('Discount applied to selected products');
      setSelected([]);
      queryClient.invalidateQueries({ queryKey: ['admin-products'] });
    } catch {
      toast.error('Bulk update failed');
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-bold text-navy-900 dark:text-white">Products</h1>
        <Link to="/admin/products/new" className="flex items-center gap-2 h-10 px-4 rounded-full bg-navy-900 dark:bg-gold-500 text-white dark:text-navy-900 text-sm font-semibold">
          <Plus size={15} /> Add Product
        </Link>
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="relative flex-1 min-w-[240px]">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-900/30 dark:text-white/30" />
          <input
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search products..."
            className="w-full h-10 pl-9 pr-3 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm"
          />
        </div>
        <div className="relative">
          <Filter size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-900/30 dark:text-white/30" />
          <select
            value={categoryFilter}
            onChange={(e) => { setCategoryFilter(e.target.value); setPage(1); }}
            className="h-10 pl-9 pr-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm"
          >
            <option value="">All Categories</option>
            {categories.map((c) => <option key={c._id} value={c.slug}>{c.name}</option>)}
          </select>
        </div>
        {selected.length > 0 && (
          <div className="flex items-center gap-2 ml-auto">
            <span className="text-sm text-navy-900/60 dark:text-white/60">{selected.length} selected</span>
            <button onClick={handleBulkDiscount} className="text-sm px-3 py-2 rounded-lg border border-navy-900/10 dark:border-white/10 dark:text-white">Bulk Discount</button>
            <button onClick={handleBulkDelete} className="text-sm px-3 py-2 rounded-lg bg-red-50 text-red-600 dark:bg-red-500/10">Delete Selected</button>
          </div>
        )}
      </div>

      <div className="bg-white dark:bg-navy-800 rounded-xl2 border border-navy-900/5 dark:border-white/10 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-navy-900/10 dark:border-white/10 text-left text-navy-900/50 dark:text-white/50">
              <th className="p-4"><input type="checkbox" checked={selected.length > 0 && selected.length === data?.products.length} onChange={toggleSelectAll} /></th>
              <th className="p-4">Product</th>
              <th className="p-4">SKU</th>
              <th className="p-4">Price</th>
              <th className="p-4">Stock</th>
              <th className="p-4">Status</th>
              <th className="p-4"></th>
            </tr>
          </thead>
          <tbody>
            {isLoading && (
              <tr><td colSpan={7} className="p-8 text-center text-navy-900/40 dark:text-white/40">Loading products...</td></tr>
            )}
            {data?.products.map((p) => (
              <tr key={p._id} className="border-b border-navy-900/5 dark:border-white/5 last:border-0">
                <td className="p-4"><input type="checkbox" checked={selected.includes(p._id)} onChange={() => toggleSelect(p._id)} /></td>
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <img src={p.images[0]} alt="" className="w-10 h-10 rounded-lg object-cover" />
                    <div>
                      <p className="font-medium text-navy-900 dark:text-white line-clamp-1 max-w-[220px]">{p.name}</p>
                      <p className="text-xs text-navy-900/40 dark:text-white/40">{p.brand}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4 text-navy-900/60 dark:text-white/60">{p.sku}</td>
                <td className="p-4 text-navy-900 dark:text-white font-medium">${p.price}</td>
                <td className="p-4">
                  <span className={p.stock <= 10 ? 'text-red-500 font-medium' : 'text-navy-900/60 dark:text-white/60'}>{p.stock}</span>
                </td>
                <td className="p-4">
                  <span className={`text-xs px-2 py-1 rounded-full ${p.availability === 'in_stock' ? 'bg-green-50 text-green-600 dark:bg-green-500/10' : 'bg-red-50 text-red-600 dark:bg-red-500/10'}`}>
                    {p.availability === 'in_stock' ? 'In Stock' : 'Out of Stock'}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <Link to={`/admin/products/${p._id}/edit`} className="p-2 rounded-lg hover:bg-navy-900/5 dark:hover:bg-white/10 text-navy-900/60 dark:text-white/60"><Pencil size={15} /></Link>
                    <button onClick={() => handleDelete(p._id)} className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 text-red-500"><Trash2 size={15} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {data?.pages > 1 && (
        <div className="flex justify-center gap-2 mt-6">
          {Array.from({ length: data.pages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={`h-9 w-9 rounded-lg text-sm ${page === i + 1 ? 'bg-navy-900 dark:bg-gold-500 text-white dark:text-navy-900' : 'text-navy-900 dark:text-white hover:bg-navy-900/5 dark:hover:bg-white/10'}`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminProducts;
