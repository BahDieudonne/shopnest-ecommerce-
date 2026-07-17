import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { DollarSign, ShoppingBag, Package, Users, AlertTriangle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import api from '../../api/axios';

const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const STATUS_COLORS = { pending: '#94A3B8', paid: '#60A5FA', processing: '#FBBF24', shipped: '#A78BFA', delivered: '#34D399', cancelled: '#F87171' };

const StatCard = ({ icon: Icon, label, value, accent }) => (
  <div className="bg-white dark:bg-navy-800 rounded-xl2 p-5 border border-navy-900/5 dark:border-white/10">
    <div className="flex items-center justify-between mb-3">
      <div className={`h-10 w-10 rounded-full flex items-center justify-center ${accent}`}>
        <Icon size={18} />
      </div>
    </div>
    <p className="text-xs text-navy-900/50 dark:text-white/50">{label}</p>
    <p className="font-display text-2xl font-bold text-navy-900 dark:text-white mt-1">{value}</p>
  </div>
);

const AdminDashboard = () => {
  const { data: summary } = useQuery({
    queryKey: ['admin-summary'],
    queryFn: async () => (await api.get('/dashboard/summary')).data.summary
  });
  const { data: monthlySales = [] } = useQuery({
    queryKey: ['admin-monthly-sales'],
    queryFn: async () => (await api.get('/dashboard/monthly-sales')).data.monthlySales
  });
  const { data: bestSellers = [] } = useQuery({
    queryKey: ['admin-best-sellers'],
    queryFn: async () => (await api.get('/dashboard/best-sellers')).data.bestSellers
  });
  const { data: recentOrders = [] } = useQuery({
    queryKey: ['admin-recent-orders'],
    queryFn: async () => (await api.get('/dashboard/recent-orders')).data.orders
  });
  const { data: statusBreakdown = [] } = useQuery({
    queryKey: ['admin-status-breakdown'],
    queryFn: async () => (await api.get('/dashboard/order-status-breakdown')).data.breakdown
  });

  const chartData = monthlySales.map((m) => ({
    month: monthNames[m._id.month - 1],
    revenue: Math.round(m.revenue * 100) / 100,
    orders: m.orders
  }));

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-navy-900 dark:text-white mb-6">Dashboard</h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        <StatCard icon={DollarSign} label="Total Revenue" value={`$${(summary?.totalRevenue ?? 0).toLocaleString()}`} accent="bg-green-50 text-green-600 dark:bg-green-500/10" />
        <StatCard icon={ShoppingBag} label="Total Orders" value={summary?.totalOrders ?? '—'} accent="bg-blue-50 text-blue-600 dark:bg-blue-500/10" />
        <StatCard icon={Package} label="Total Products" value={summary?.totalProducts ?? '—'} accent="bg-purple-50 text-purple-600 dark:bg-purple-500/10" />
        <StatCard icon={Users} label="Total Customers" value={summary?.totalCustomers ?? '—'} accent="bg-gold-50 text-gold-600 dark:bg-gold-500/10" />
        <StatCard icon={AlertTriangle} label="Low Stock Items" value={summary?.lowStockCount ?? '—'} accent="bg-red-50 text-red-600 dark:bg-red-500/10" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 bg-white dark:bg-navy-800 rounded-xl2 p-6 border border-navy-900/5 dark:border-white/10">
          <h3 className="font-semibold text-navy-900 dark:text-white mb-4">Monthly Revenue</h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#94A3B833" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip formatter={(v) => `$${v}`} />
              <Line type="monotone" dataKey="revenue" stroke="#F59E0B" strokeWidth={2.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white dark:bg-navy-800 rounded-xl2 p-6 border border-navy-900/5 dark:border-white/10">
          <h3 className="font-semibold text-navy-900 dark:text-white mb-4">Order Status</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={statusBreakdown} dataKey="count" nameKey="_id" cx="50%" cy="50%" outerRadius={70}>
                {statusBreakdown.map((entry, i) => (
                  <Cell key={i} fill={STATUS_COLORS[entry._id] || '#94A3B8'} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {statusBreakdown.map((s) => (
              <div key={s._id} className="flex items-center gap-1.5 text-xs text-navy-900/60 dark:text-white/60">
                <span className="h-2 w-2 rounded-full" style={{ background: STATUS_COLORS[s._id] || '#94A3B8' }} />
                {s._id} ({s.count})
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-navy-800 rounded-xl2 p-6 border border-navy-900/5 dark:border-white/10">
          <h3 className="font-semibold text-navy-900 dark:text-white mb-4">Best Sellers</h3>
          <div className="space-y-3">
            {bestSellers.slice(0, 6).map((p) => (
              <div key={p._id} className="flex items-center gap-3">
                <img src={p.image} alt="" className="w-10 h-10 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-navy-900 dark:text-white truncate">{p.name}</p>
                  <p className="text-xs text-navy-900/50 dark:text-white/50">{p.totalSold} sold</p>
                </div>
                <p className="text-sm font-semibold text-navy-900 dark:text-white">${p.revenue.toFixed(0)}</p>
              </div>
            ))}
            {bestSellers.length === 0 && <p className="text-sm text-navy-900/40 dark:text-white/40">No sales data yet.</p>}
          </div>
        </div>

        <div className="bg-white dark:bg-navy-800 rounded-xl2 p-6 border border-navy-900/5 dark:border-white/10">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-navy-900 dark:text-white">Recent Orders</h3>
            <Link to="/admin/orders" className="text-xs text-gold-600 dark:text-gold-400 hover:underline">View all</Link>
          </div>
          <div className="space-y-3">
            {recentOrders.slice(0, 6).map((o) => (
              <Link key={o._id} to={`/admin/orders/${o._id}`} className="flex items-center justify-between text-sm">
                <div>
                  <p className="font-medium text-navy-900 dark:text-white">{o.orderNumber}</p>
                  <p className="text-xs text-navy-900/50 dark:text-white/50">{o.user?.name}</p>
                </div>
                <p className="font-semibold text-navy-900 dark:text-white">${o.totalPrice.toFixed(2)}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
