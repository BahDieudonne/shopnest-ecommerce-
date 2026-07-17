import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { AlertTriangle } from 'lucide-react';
import api from '../../api/axios';

const AdminInventory = () => {
  const queryClient = useQueryClient();
  const [editingStock, setEditingStock] = useState({});

  const { data: lowStock = [] } = useQuery({
    queryKey: ['admin-low-stock'],
    queryFn: async () => (await api.get('/products/low-stock', { params: { threshold: 15 } })).data.products
  });

  const { data: allProducts } = useQuery({
    queryKey: ['admin-inventory-all'],
    queryFn: async () => (await api.get('/products', { params: { limit: 100 } })).data.products
  });

  const handleStockUpdate = async (productId) => {
    const newStock = editingStock[productId];
    if (newStock === undefined || newStock === '') return;
    try {
      await api.put(`/products/${productId}`, { stock: Number(newStock) });
      toast.success('Stock updated');
      queryClient.invalidateQueries({ queryKey: ['admin-low-stock'] });
      queryClient.invalidateQueries({ queryKey: ['admin-inventory-all'] });
      setEditingStock((prev) => { const next = { ...prev }; delete next[productId]; return next; });
    } catch {
      toast.error('Could not update stock');
    }
  };

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-navy-900 dark:text-white mb-6">Inventory</h1>

      {lowStock.length > 0 && (
        <div className="bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 rounded-xl2 p-5 mb-8">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle size={18} className="text-amber-600" />
            <h3 className="font-semibold text-amber-800 dark:text-amber-300">Low Stock Alert ({lowStock.length} items)</h3>
          </div>
          <div className="grid sm:grid-cols-2 gap-2">
            {lowStock.map((p) => (
              <div key={p._id} className="flex items-center justify-between text-sm bg-white dark:bg-navy-800 rounded-lg px-3 py-2">
                <span className="text-navy-900 dark:text-white truncate">{p.name}</span>
                <span className="text-amber-600 font-semibold shrink-0 ml-2">{p.stock} left</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="bg-white dark:bg-navy-800 rounded-xl2 border border-navy-900/5 dark:border-white/10 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-navy-900/10 dark:border-white/10 text-left text-navy-900/50 dark:text-white/50">
              <th className="p-4">Product</th>
              <th className="p-4">SKU</th>
              <th className="p-4">Current Stock</th>
              <th className="p-4">Update Stock</th>
            </tr>
          </thead>
          <tbody>
            {allProducts?.map((p) => (
              <tr key={p._id} className="border-b border-navy-900/5 dark:border-white/5 last:border-0">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <img src={p.images[0]} alt="" className="w-9 h-9 rounded-lg object-cover" />
                    <span className="text-navy-900 dark:text-white line-clamp-1 max-w-[200px]">{p.name}</span>
                  </div>
                </td>
                <td className="p-4 text-navy-900/50 dark:text-white/50">{p.sku}</td>
                <td className="p-4">
                  <span className={p.stock <= 15 ? 'text-red-500 font-semibold' : 'text-navy-900 dark:text-white'}>{p.stock}</span>
                </td>
                <td className="p-4">
                  <div className="flex gap-2">
                    <input
                      type="number"
                      placeholder="New stock"
                      value={editingStock[p._id] ?? ''}
                      onChange={(e) => setEditingStock((prev) => ({ ...prev, [p._id]: e.target.value }))}
                      className="w-24 h-9 px-3 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-900 dark:text-white text-sm"
                    />
                    <button onClick={() => handleStockUpdate(p._id)} className="text-xs px-3 py-2 rounded-lg bg-navy-900 dark:bg-gold-500 text-white dark:text-navy-900 font-medium">Update</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminInventory;
