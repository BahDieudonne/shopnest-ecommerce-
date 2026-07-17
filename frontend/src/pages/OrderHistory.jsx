import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Package } from 'lucide-react';
import api from '../api/axios';

const statusColors = {
  pending: 'bg-gray-100 text-gray-700 dark:bg-gray-500/10 dark:text-gray-300',
  paid: 'bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300',
  processing: 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300',
  shipped: 'bg-purple-50 text-purple-700 dark:bg-purple-500/10 dark:text-purple-300',
  delivered: 'bg-green-50 text-green-700 dark:bg-green-500/10 dark:text-green-300',
  cancelled: 'bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-300'
};

const OrderHistory = () => {
  const { data: orders = [], isLoading } = useQuery({
    queryKey: ['my-orders'],
    queryFn: async () => {
      const { data } = await api.get('/orders/my-orders');
      return data.orders;
    }
  });

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="font-display text-3xl font-bold text-navy-900 dark:text-white mb-8">Order History</h1>

      {isLoading && <p className="text-navy-900/50 dark:text-white/50">Loading orders...</p>}

      {!isLoading && orders.length === 0 && (
        <div className="text-center py-16">
          <Package size={40} className="mx-auto text-navy-900/20 dark:text-white/20 mb-4" />
          <p className="text-navy-900/60 dark:text-white/60 mb-4">You haven&apos;t placed any orders yet.</p>
          <Link to="/shop" className="inline-block px-6 py-3 rounded-full bg-navy-900 dark:bg-gold-500 text-white dark:text-navy-900 text-sm font-semibold">Start Shopping</Link>
        </div>
      )}

      <div className="space-y-4">
        {orders.map((order) => (
          <Link
            key={order._id}
            to={`/orders/${order._id}`}
            className="block p-5 rounded-xl2 border border-navy-900/10 dark:border-white/10 hover:border-gold-500 transition-colors"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <p className="font-semibold text-navy-900 dark:text-white">{order.orderNumber}</p>
                <p className="text-xs text-navy-900/50 dark:text-white/50">Placed on {new Date(order.createdAt).toLocaleDateString()}</p>
              </div>
              <span className={`text-xs font-medium capitalize px-3 py-1 rounded-full ${statusColors[order.status]}`}>{order.status}</span>
            </div>
            <div className="flex -space-x-2 mb-3">
              {order.items.slice(0, 5).map((item, i) => (
                <img key={i} src={item.image} alt="" className="w-10 h-10 rounded-full border-2 border-white dark:border-navy-900 object-cover" />
              ))}
              {order.items.length > 5 && (
                <div className="w-10 h-10 rounded-full border-2 border-white dark:border-navy-900 bg-navy-900/10 dark:bg-white/10 flex items-center justify-center text-xs font-medium text-navy-900 dark:text-white">
                  +{order.items.length - 5}
                </div>
              )}
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-navy-900/50 dark:text-white/50">{order.items.length} item(s)</span>
              <span className="font-semibold text-navy-900 dark:text-white">${order.totalPrice.toFixed(2)}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default OrderHistory;
