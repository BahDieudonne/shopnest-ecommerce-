import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { CheckCircle2 } from 'lucide-react';
import api from '../api/axios';

const OrderConfirmation = () => {
  const { id } = useParams();
  const { data, isLoading } = useQuery({
    queryKey: ['order', id],
    queryFn: async () => {
      const { data } = await api.get(`/orders/${id}`);
      return data.order;
    }
  });

  if (isLoading) return <div className="max-w-3xl mx-auto px-4 py-24 text-center text-navy-900/50 dark:text-white/50">Loading...</div>;
  if (!data) return null;

  return (
    <div className="max-w-3xl mx-auto px-4 py-16 text-center">
      <div className="h-16 w-16 rounded-full bg-green-50 dark:bg-green-500/10 flex items-center justify-center mx-auto mb-6">
        <CheckCircle2 size={32} className="text-green-600" />
      </div>
      <h1 className="font-display text-3xl font-bold text-navy-900 dark:text-white mb-2">Order Confirmed</h1>
      <p className="text-navy-900/60 dark:text-white/60 mb-8">
        Thank you! Your order <span className="font-semibold text-navy-900 dark:text-white">{data.orderNumber}</span> has been placed successfully.
      </p>

      <div className="text-left bg-navy-900/[0.02] dark:bg-white/5 rounded-xl2 p-6 mb-8">
        <div className="flex justify-between text-sm mb-4 pb-4 border-b border-navy-900/10 dark:border-white/10">
          <div>
            <p className="text-navy-900/50 dark:text-white/50">Order Number</p>
            <p className="font-semibold text-navy-900 dark:text-white">{data.orderNumber}</p>
          </div>
          <div className="text-right">
            <p className="text-navy-900/50 dark:text-white/50">Total</p>
            <p className="font-semibold text-navy-900 dark:text-white">${data.totalPrice.toFixed(2)}</p>
          </div>
        </div>
        <div className="space-y-3">
          {data.items.map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <img src={item.image} alt={item.name} className="w-14 h-14 rounded-lg object-cover" />
              <div className="flex-1">
                <p className="text-sm font-medium text-navy-900 dark:text-white">{item.name}</p>
                <p className="text-xs text-navy-900/50 dark:text-white/50">Qty: {item.quantity}</p>
              </div>
              <p className="text-sm font-semibold text-navy-900 dark:text-white">${(item.price * item.quantity).toFixed(2)}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center gap-3">
        <Link to="/orders" className="h-12 px-6 rounded-full border border-navy-900/15 dark:border-white/15 text-navy-900 dark:text-white text-sm font-semibold flex items-center">View Orders</Link>
        <Link to="/shop" className="h-12 px-6 rounded-full bg-navy-900 dark:bg-gold-500 text-white dark:text-navy-900 text-sm font-semibold flex items-center">Continue Shopping</Link>
      </div>
    </div>
  );
};

export default OrderConfirmation;
