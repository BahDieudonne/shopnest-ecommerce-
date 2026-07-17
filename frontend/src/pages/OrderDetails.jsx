import { useParams, Link } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { ChevronLeft, Package, MapPin, CreditCard } from 'lucide-react';
import api from '../api/axios';

const statusSteps = ['pending', 'paid', 'processing', 'shipped', 'delivered'];

const OrderDetails = () => {
  const { id } = useParams();
  const queryClient = useQueryClient();

  const { data: order, isLoading } = useQuery({
    queryKey: ['order', id],
    queryFn: async () => {
      const { data } = await api.get(`/orders/${id}`);
      return data.order;
    }
  });

  const handleCancel = async () => {
    if (!window.confirm('Are you sure you want to cancel this order?')) return;
    try {
      await api.put(`/orders/${id}/cancel`, { reason: 'Customer requested cancellation' });
      toast.success('Order cancelled');
      queryClient.invalidateQueries({ queryKey: ['order', id] });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not cancel order');
    }
  };

  if (isLoading) return <div className="max-w-4xl mx-auto px-4 py-20 text-center text-navy-900/50 dark:text-white/50">Loading order...</div>;
  if (!order) return null;

  const currentStepIndex = statusSteps.indexOf(order.status);

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <Link to="/orders" className="inline-flex items-center gap-1 text-sm text-navy-900/50 dark:text-white/50 hover:text-gold-500 mb-6">
        <ChevronLeft size={15} /> Back to orders
      </Link>

      <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
        <div>
          <h1 className="font-display text-2xl font-bold text-navy-900 dark:text-white">{order.orderNumber}</h1>
          <p className="text-sm text-navy-900/50 dark:text-white/50">Placed on {new Date(order.createdAt).toLocaleDateString()}</p>
        </div>
        {['pending', 'paid'].includes(order.status) && (
          <button onClick={handleCancel} className="text-sm text-red-500 border border-red-200 dark:border-red-500/30 px-4 py-2 rounded-full hover:bg-red-50 dark:hover:bg-red-500/10">
            Cancel Order
          </button>
        )}
      </div>

      {/* Status tracker */}
      {order.status !== 'cancelled' ? (
        <div className="flex items-center mb-10 overflow-x-auto pb-2">
          {statusSteps.map((step, i) => (
            <div key={step} className="flex items-center shrink-0">
              <div className="flex flex-col items-center">
                <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold ${i <= currentStepIndex ? 'bg-gold-500 text-navy-900' : 'bg-navy-900/10 dark:bg-white/10 text-navy-900/40 dark:text-white/40'}`}>
                  {i + 1}
                </div>
                <span className="text-xs mt-1 capitalize text-navy-900/60 dark:text-white/60">{step}</span>
              </div>
              {i < statusSteps.length - 1 && <div className={`w-16 h-0.5 mx-1 ${i < currentStepIndex ? 'bg-gold-500' : 'bg-navy-900/10 dark:bg-white/10'}`} />}
            </div>
          ))}
        </div>
      ) : (
        <div className="mb-10 p-4 rounded-xl bg-red-50 dark:bg-red-500/10 text-red-600 text-sm">
          This order was cancelled{order.cancelReason ? `: ${order.cancelReason}` : '.'}
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="p-5 rounded-xl2 border border-navy-900/10 dark:border-white/10">
          <div className="flex items-center gap-2 mb-3">
            <MapPin size={16} className="text-gold-500" />
            <h3 className="font-semibold text-sm text-navy-900 dark:text-white">Shipping Address</h3>
          </div>
          <p className="text-sm text-navy-900/60 dark:text-white/60">
            {order.shippingAddress.fullName}<br />
            {order.shippingAddress.street}<br />
            {order.shippingAddress.city}, {order.shippingAddress.state}<br />
            {order.shippingAddress.country}
          </p>
        </div>
        <div className="p-5 rounded-xl2 border border-navy-900/10 dark:border-white/10">
          <div className="flex items-center gap-2 mb-3">
            <CreditCard size={16} className="text-gold-500" />
            <h3 className="font-semibold text-sm text-navy-900 dark:text-white">Payment</h3>
          </div>
          <p className="text-sm text-navy-900/60 dark:text-white/60 capitalize">{order.paymentMethod.replace('_', ' ')}</p>
          <p className="text-sm text-navy-900/60 dark:text-white/60">{order.isPaid ? 'Paid' : 'Payment pending'}</p>
        </div>
      </div>

      <div className="p-5 rounded-xl2 border border-navy-900/10 dark:border-white/10 mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Package size={16} className="text-gold-500" />
          <h3 className="font-semibold text-sm text-navy-900 dark:text-white">Items</h3>
        </div>
        <div className="space-y-3">
          {order.items.map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <img src={item.image} alt={item.name} className="w-14 h-14 rounded-lg object-cover" />
              <div className="flex-1">
                <p className="text-sm font-medium text-navy-900 dark:text-white">{item.name}</p>
                <p className="text-xs text-navy-900/50 dark:text-white/50">Qty: {item.quantity} × ${item.price}</p>
              </div>
              <p className="text-sm font-semibold text-navy-900 dark:text-white">${(item.price * item.quantity).toFixed(2)}</p>
            </div>
          ))}
        </div>
        <div className="border-t border-navy-900/10 dark:border-white/10 mt-4 pt-4 space-y-1.5 text-sm">
          <div className="flex justify-between text-navy-900/60 dark:text-white/60"><span>Subtotal</span><span>${order.itemsPrice.toFixed(2)}</span></div>
          {order.discountAmount > 0 && <div className="flex justify-between text-green-600"><span>Discount</span><span>-${order.discountAmount.toFixed(2)}</span></div>}
          <div className="flex justify-between text-navy-900/60 dark:text-white/60"><span>Shipping</span><span>{order.shippingPrice === 0 ? 'Free' : `$${order.shippingPrice.toFixed(2)}`}</span></div>
          <div className="flex justify-between text-navy-900/60 dark:text-white/60"><span>Tax</span><span>${order.taxPrice.toFixed(2)}</span></div>
          <div className="flex justify-between font-semibold text-navy-900 dark:text-white text-base pt-2 border-t border-navy-900/10 dark:border-white/10 mt-2">
            <span>Total</span><span>${order.totalPrice.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
