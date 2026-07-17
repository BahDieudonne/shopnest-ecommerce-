import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import api from '../../api/axios';

const statuses = ['all', 'pending', 'paid', 'processing', 'shipped', 'delivered', 'cancelled'];
const statusColors = {
  pending: 'bg-gray-100 text-gray-700 dark:bg-gray-500/10 dark:text-gray-300',
  paid: 'bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300',
  processing: 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300',
  shipped: 'bg-purple-50 text-purple-700 dark:bg-purple-500/10 dark:text-purple-300',
  delivered: 'bg-green-50 text-green-700 dark:bg-green-500/10 dark:text-green-300',
  cancelled: 'bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-300'
};

const AdminOrders = () => {
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);

  const { data, isLoading } = useQuery({
    queryKey: ['admin-orders', statusFilter, page],
    queryFn: async () => {
      const params = { limit: 15, page };
      if (statusFilter !== 'all') params.status = statusFilter;
      const { data } = await api.get('/orders', { params });
      return data;
    },
    keepPreviousData: true
  });

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-navy-900 dark:text-white mb-6">Orders</h1>

      <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
        {statuses.map((s) => (
          <button
            key={s}
            onClick={() => { setStatusFilter(s); setPage(1); }}
            className={`shrink-0 px-4 py-2 rounded-full text-sm capitalize ${statusFilter === s ? 'bg-navy-900 dark:bg-gold-500 text-white dark:text-navy-900 font-semibold' : 'text-navy-900/60 dark:text-white/60 border border-navy-900/10 dark:border-white/10'}`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="bg-white dark:bg-navy-800 rounded-xl2 border border-navy-900/5 dark:border-white/10 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-navy-900/10 dark:border-white/10 text-left text-navy-900/50 dark:text-white/50">
              <th className="p-4">Order</th>
              <th className="p-4">Customer</th>
              <th className="p-4">Date</th>
              <th className="p-4">Items</th>
              <th className="p-4">Total</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {isLoading && <tr><td colSpan={6} className="p-8 text-center text-navy-900/40 dark:text-white/40">Loading orders...</td></tr>}
            {data?.orders.map((o) => (
              <tr key={o._id} className="border-b border-navy-900/5 dark:border-white/5 last:border-0 hover:bg-navy-900/[0.02] dark:hover:bg-white/5">
                <td className="p-4">
                  <Link to={`/admin/orders/${o._id}`} className="font-medium text-navy-900 dark:text-white hover:text-gold-500">{o.orderNumber}</Link>
                </td>
                <td className="p-4 text-navy-900/70 dark:text-white/70">{o.user?.name}</td>
                <td className="p-4 text-navy-900/50 dark:text-white/50">{new Date(o.createdAt).toLocaleDateString()}</td>
                <td className="p-4 text-navy-900/50 dark:text-white/50">{o.items.length}</td>
                <td className="p-4 font-semibold text-navy-900 dark:text-white">${o.totalPrice.toFixed(2)}</td>
                <td className="p-4"><span className={`text-xs px-2 py-1 rounded-full capitalize ${statusColors[o.status]}`}>{o.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {data?.pages > 1 && (
        <div className="flex justify-center gap-2 mt-6">
          {Array.from({ length: data.pages }).map((_, i) => (
            <button key={i} onClick={() => setPage(i + 1)} className={`h-9 w-9 rounded-lg text-sm ${page === i + 1 ? 'bg-navy-900 dark:bg-gold-500 text-white dark:text-navy-900' : 'text-navy-900 dark:text-white hover:bg-navy-900/5 dark:hover:bg-white/10'}`}>
              {i + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
