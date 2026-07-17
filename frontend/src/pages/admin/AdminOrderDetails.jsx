import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { ChevronLeft } from 'lucide-react';
import api from '../../api/axios';

const statusOptions = ['pending', 'paid', 'processing', 'shipped', 'delivered', 'cancelled'];

const AdminOrderDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: order, isLoading } = useQuery({
    queryKey: ['admin-order', id],
    queryFn: async () => (await api.get(`/orders/${id}`)).data.order
  });

  const handleStatusChange = async (status) => {
    try {
      await api.put(`/orders/${id}/status`, { status });
      toast.success(`Order marked as ${status}`);
      queryClient.invalidateQueries({ queryKey: ['admin-order', id] });
      queryClient.invalidateQueries({ queryKey: ['admin-orders'] });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not update status');
    }
  };

  if (isLoading) return <p className="text-navy-900/50 dark:text-white/50">Loading order...</p>;
  if (!order) return null;

  return (
    <div className="max-w-3xl">
      <button onClick={() => navigate('/admin/orders')} className="flex items-center gap-1 text-sm text-navy-900/50 dark:text-white/50 hover:text-gold-500 mb-4">
        <ChevronLeft size={15} /> Back to orders
      </button>

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-navy-900 dark:text-white">{order.orderNumber}</h1>
          <p className="text-sm text-navy-900/50 dark:text-white/50">{order.user?.name} · {order.user?.email}</p>
        </div>
        <select
          value={order.status}
          onChange={(e) => handleStatusChange(e.target.value)}
          className="h-10 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm capitalize"
        >
          {statusOptions.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <div className="bg-white dark:bg-navy-800 rounded-xl2 p-5 border border-navy-900/5 dark:border-white/10">
          <h3 className="font-semibold text-sm text-navy-900 dark:text-white mb-2">Shipping Address</h3>
          <p className="text-sm text-navy-900/60 dark:text-white/60">
            {order.shippingAddress.fullName}<br />{order.shippingAddress.street}<br />{order.shippingAddress.city}, {order.shippingAddress.state}<br />{order.shippingAddress.country}
          </p>
        </div>
        <div className="bg-white dark:bg-navy-800 rounded-xl2 p-5 border border-navy-900/5 dark:border-white/10">
          <h3 className="font-semibold text-sm text-navy-900 dark:text-white mb-2">Payment</h3>
          <p className="text-sm text-navy-900/60 dark:text-white/60 capitalize">{order.paymentMethod.replace('_', ' ')}</p>
          <p className="text-sm text-navy-900/60 dark:text-white/60">{order.isPaid ? 'Paid' : 'Not paid'}</p>
        </div>
      </div>

      <div className="bg-white dark:bg-navy-800 rounded-xl2 p-5 border border-navy-900/5 dark:border-white/10 mb-6">
        <h3 className="font-semibold text-sm text-navy-900 dark:text-white mb-4">Items</h3>
        <div className="space-y-3">
          {order.items.map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
              <div className="flex-1">
                <p className="text-sm font-medium text-navy-900 dark:text-white">{item.name}</p>
                <p className="text-xs text-navy-900/50 dark:text-white/50">Qty: {item.quantity}</p>
              </div>
              <p className="text-sm font-semibold text-navy-900 dark:text-white">${(item.price * item.quantity).toFixed(2)}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white dark:bg-navy-800 rounded-xl2 p-5 border border-navy-900/5 dark:border-white/10">
        <h3 className="font-semibold text-sm text-navy-900 dark:text-white mb-3">Status History</h3>
        <div className="space-y-2">
          {order.statusHistory?.map((h, i) => (
            <div key={i} className="flex items-center justify-between text-sm">
              <span className="capitalize text-navy-900/70 dark:text-white/70">{h.status}</span>
              <span className="text-xs text-navy-900/40 dark:text-white/40">{new Date(h.changedAt).toLocaleString()}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminOrderDetails;
