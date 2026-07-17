import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import { Package, MapPin, User as UserIcon, Heart, ArrowRight } from 'lucide-react';
import api from '../api/axios';

const Dashboard = () => {
  const { user } = useSelector((s) => s.auth);

  const { data: orders = [] } = useQuery({
    queryKey: ['my-orders'],
    queryFn: async () => {
      const { data } = await api.get('/orders/my-orders');
      return data.orders;
    }
  });

  const recentOrders = orders.slice(0, 3);
  const totalSpent = orders.filter((o) => o.isPaid).reduce((sum, o) => sum + o.totalPrice, 0);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="font-display text-3xl font-bold text-navy-900 dark:text-white mb-1">Hi, {user?.name?.split(' ')[0]}</h1>
      <p className="text-navy-900/50 dark:text-white/50 text-sm mb-8">Here&apos;s what's happening with your account.</p>

      <div className="grid sm:grid-cols-3 gap-4 mb-10">
        <div className="p-5 rounded-xl2 border border-navy-900/10 dark:border-white/10">
          <p className="text-xs text-navy-900/50 dark:text-white/50 mb-1">Total Orders</p>
          <p className="font-display text-2xl font-bold text-navy-900 dark:text-white">{orders.length}</p>
        </div>
        <div className="p-5 rounded-xl2 border border-navy-900/10 dark:border-white/10">
          <p className="text-xs text-navy-900/50 dark:text-white/50 mb-1">Total Spent</p>
          <p className="font-display text-2xl font-bold text-navy-900 dark:text-white">${totalSpent.toFixed(2)}</p>
        </div>
        <div className="p-5 rounded-xl2 border border-navy-900/10 dark:border-white/10">
          <p className="text-xs text-navy-900/50 dark:text-white/50 mb-1">Account Status</p>
          <p className="font-display text-2xl font-bold text-green-600">Active</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[
          { to: '/orders', icon: Package, label: 'Order History' },
          { to: '/addresses', icon: MapPin, label: 'Saved Addresses' },
          { to: '/wishlist', icon: Heart, label: 'Wishlist' },
          { to: '/profile', icon: UserIcon, label: 'Profile Settings' }
        ].map(({ to, icon: Icon, label }) => (
          <Link key={to} to={to} className="flex items-center gap-3 p-4 rounded-xl2 border border-navy-900/10 dark:border-white/10 hover:border-gold-500 transition-colors">
            <div className="h-10 w-10 rounded-full bg-gold-500/10 flex items-center justify-center shrink-0">
              <Icon size={18} className="text-gold-600 dark:text-gold-400" />
            </div>
            <span className="text-sm font-medium text-navy-900 dark:text-white">{label}</span>
          </Link>
        ))}
      </div>

      <div className="flex items-center justify-between mb-4">
        <h2 className="font-semibold text-lg text-navy-900 dark:text-white">Recent Orders</h2>
        <Link to="/orders" className="text-sm text-gold-600 dark:text-gold-400 flex items-center gap-1 hover:underline">
          View all <ArrowRight size={14} />
        </Link>
      </div>

      {recentOrders.length === 0 ? (
        <p className="text-sm text-navy-900/50 dark:text-white/50">You haven&apos;t placed any orders yet.</p>
      ) : (
        <div className="space-y-3">
          {recentOrders.map((order) => (
            <Link
              key={order._id}
              to={`/orders/${order._id}`}
              className="flex items-center justify-between p-4 rounded-xl2 border border-navy-900/10 dark:border-white/10 hover:border-gold-500 transition-colors"
            >
              <div>
                <p className="font-medium text-sm text-navy-900 dark:text-white">{order.orderNumber}</p>
                <p className="text-xs text-navy-900/50 dark:text-white/50">{new Date(order.createdAt).toLocaleDateString()} · {order.items.length} items</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-navy-900 dark:text-white">${order.totalPrice.toFixed(2)}</p>
                <span className="text-xs capitalize px-2 py-0.5 rounded-full bg-gold-500/10 text-gold-700 dark:text-gold-400">{order.status}</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
