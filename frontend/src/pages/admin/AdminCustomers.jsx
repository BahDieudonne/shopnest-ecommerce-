import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { Search } from 'lucide-react';
import api from '../../api/axios';

const AdminCustomers = () => {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const { data, isLoading } = useQuery({
    queryKey: ['admin-customers', search, page],
    queryFn: async () => {
      const params = { limit: 15, page };
      if (search) params.search = search;
      const { data } = await api.get('/users', { params });
      return data;
    },
    keepPreviousData: true
  });

  const toggleActive = async (user) => {
    try {
      await api.put(`/users/${user._id}`, { active: !user.active });
      toast.success(user.active ? 'Customer deactivated' : 'Customer activated');
      queryClient.invalidateQueries({ queryKey: ['admin-customers'] });
    } catch {
      toast.error('Could not update customer');
    }
  };

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-navy-900 dark:text-white mb-6">Customers</h1>

      <div className="relative max-w-sm mb-4">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-900/30 dark:text-white/30" />
        <input
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          placeholder="Search by name or email..."
          className="w-full h-10 pl-9 pr-3 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm"
        />
      </div>

      <div className="bg-white dark:bg-navy-800 rounded-xl2 border border-navy-900/5 dark:border-white/10 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-navy-900/10 dark:border-white/10 text-left text-navy-900/50 dark:text-white/50">
              <th className="p-4">Customer</th>
              <th className="p-4">Orders</th>
              <th className="p-4">Total Spent</th>
              <th className="p-4">Joined</th>
              <th className="p-4">Status</th>
              <th className="p-4"></th>
            </tr>
          </thead>
          <tbody>
            {isLoading && <tr><td colSpan={6} className="p-8 text-center text-navy-900/40 dark:text-white/40">Loading customers...</td></tr>}
            {data?.users.map((u) => (
              <tr key={u._id} className="border-b border-navy-900/5 dark:border-white/5 last:border-0">
                <td className="p-4">
                  <p className="font-medium text-navy-900 dark:text-white">{u.name}</p>
                  <p className="text-xs text-navy-900/40 dark:text-white/40">{u.email}</p>
                </td>
                <td className="p-4 text-navy-900/70 dark:text-white/70">{u.orderCount}</td>
                <td className="p-4 font-medium text-navy-900 dark:text-white">${u.totalSpent.toFixed(2)}</td>
                <td className="p-4 text-navy-900/50 dark:text-white/50">{new Date(u.createdAt).toLocaleDateString()}</td>
                <td className="p-4">
                  <span className={`text-xs px-2 py-1 rounded-full ${u.active ? 'bg-green-50 text-green-600 dark:bg-green-500/10' : 'bg-red-50 text-red-600 dark:bg-red-500/10'}`}>
                    {u.active ? 'Active' : 'Deactivated'}
                  </span>
                </td>
                <td className="p-4">
                  <button onClick={() => toggleActive(u)} className="text-xs text-gold-600 dark:text-gold-400 hover:underline">
                    {u.active ? 'Deactivate' : 'Activate'}
                  </button>
                </td>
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

export default AdminCustomers;
