import { useQuery } from '@tanstack/react-query';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import api from '../../api/axios';

const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const AdminAnalytics = () => {
  const { data: monthlySales = [] } = useQuery({
    queryKey: ['analytics-monthly-sales'],
    queryFn: async () => (await api.get('/dashboard/monthly-sales')).data.monthlySales
  });
  const { data: topCategories = [] } = useQuery({
    queryKey: ['analytics-top-categories'],
    queryFn: async () => (await api.get('/dashboard/top-categories')).data.topCategories
  });
  const { data: bestSellers = [] } = useQuery({
    queryKey: ['analytics-best-sellers'],
    queryFn: async () => (await api.get('/dashboard/best-sellers')).data.bestSellers
  });

  const salesData = monthlySales.map((m) => ({ month: monthNames[m._id.month - 1], orders: m.orders, revenue: Math.round(m.revenue * 100) / 100 }));
  const categoryData = topCategories.map((c) => ({ name: c.name, revenue: Math.round(c.revenue * 100) / 100, units: c.unitsSold }));

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-navy-900 dark:text-white mb-6">Analytics</h1>

      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white dark:bg-navy-800 rounded-xl2 p-6 border border-navy-900/5 dark:border-white/10">
          <h3 className="font-semibold text-navy-900 dark:text-white mb-4">Orders per Month</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#94A3B833" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="orders" fill="#0F172A" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white dark:bg-navy-800 rounded-xl2 p-6 border border-navy-900/5 dark:border-white/10">
          <h3 className="font-semibold text-navy-900 dark:text-white mb-4">Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#94A3B833" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip formatter={(v) => `$${v}`} />
              <Line type="monotone" dataKey="revenue" stroke="#F59E0B" strokeWidth={2.5} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-navy-800 rounded-xl2 p-6 border border-navy-900/5 dark:border-white/10">
          <h3 className="font-semibold text-navy-900 dark:text-white mb-4">Top Categories by Revenue</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={categoryData} layout="vertical" margin={{ left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#94A3B833" />
              <XAxis type="number" tick={{ fontSize: 12 }} />
              <YAxis type="category" dataKey="name" width={100} tick={{ fontSize: 11 }} />
              <Tooltip formatter={(v) => `$${v}`} />
              <Bar dataKey="revenue" fill="#F59E0B" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white dark:bg-navy-800 rounded-xl2 p-6 border border-navy-900/5 dark:border-white/10">
          <h3 className="font-semibold text-navy-900 dark:text-white mb-4">Product Performance</h3>
          <div className="space-y-3">
            {bestSellers.slice(0, 8).map((p, i) => (
              <div key={p._id} className="flex items-center gap-3">
                <span className="text-xs text-navy-900/30 dark:text-white/30 w-4">{i + 1}</span>
                <img src={p.image} alt="" className="w-9 h-9 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-navy-900 dark:text-white truncate">{p.name}</p>
                  <div className="w-full h-1.5 bg-navy-900/5 dark:bg-white/10 rounded-full mt-1">
                    <div className="h-full bg-gold-500 rounded-full" style={{ width: `${Math.min(100, (p.totalSold / (bestSellers[0]?.totalSold || 1)) * 100)}%` }} />
                  </div>
                </div>
                <span className="text-xs text-navy-900/50 dark:text-white/50 shrink-0">{p.totalSold} sold</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminAnalytics;
