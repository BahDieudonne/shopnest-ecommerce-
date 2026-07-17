import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Minus, Plus, Trash2, ShoppingCart, Tag } from 'lucide-react';
import toast from 'react-hot-toast';
import { updateCartItem, removeCartItem, applyCoupon, removeCoupon } from '../store/slices/cartSlice';
import { useAuth } from '../hooks/useAuth';

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { cart, status } = useSelector((s) => s.cart);
  const [couponInput, setCouponInput] = useState('');

  const handleQuantityChange = (itemId, quantity) => {
    if (quantity < 1) return;
    dispatch(updateCartItem({ itemId, quantity }));
  };

  const handleRemove = (itemId) => {
    dispatch(removeCartItem(itemId)).then(() => toast.success('Item removed'));
  };

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    dispatch(applyCoupon(couponInput.trim()))
      .unwrap()
      .then(() => { toast.success('Coupon applied'); setCouponInput(''); })
      .catch((err) => toast.error(err));
  };

  if (!isAuthenticated) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <ShoppingCart size={40} className="mx-auto text-navy-900/20 dark:text-white/20 mb-4" />
        <p className="text-navy-900/60 dark:text-white/60 mb-4">Sign in to view your cart.</p>
        <Link to="/login" className="inline-block px-6 py-3 rounded-full bg-navy-900 dark:bg-gold-500 text-white dark:text-navy-900 text-sm font-semibold">Sign In</Link>
      </div>
    );
  }

  const items = cart?.items || [];

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="font-display text-3xl font-bold text-navy-900 dark:text-white mb-8">Shopping Cart</h1>

      {items.length === 0 ? (
        <div className="text-center py-16">
          <ShoppingCart size={40} className="mx-auto text-navy-900/20 dark:text-white/20 mb-4" />
          <p className="text-navy-900/60 dark:text-white/60 mb-4">Your cart is empty.</p>
          <Link to="/shop" className="inline-block px-6 py-3 rounded-full bg-navy-900 dark:bg-gold-500 text-white dark:text-navy-900 text-sm font-semibold">Start Shopping</Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={item._id} className="flex gap-4 p-4 rounded-xl2 border border-navy-900/10 dark:border-white/10">
                <Link to={`/product/${item.product.slug}`} className="shrink-0">
                  <img src={item.product.image} alt={item.product.name} className="w-24 h-24 rounded-lg object-cover" />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link to={`/product/${item.product.slug}`} className="font-medium text-navy-900 dark:text-white hover:text-gold-500 transition-colors line-clamp-1">
                    {item.product.name}
                  </Link>
                  {Object.keys(item.variant || {}).length > 0 && (
                    <p className="text-xs text-navy-900/40 dark:text-white/40 mt-1">
                      {Object.entries(item.variant).map(([k, v]) => `${k}: ${v}`).join(' · ')}
                    </p>
                  )}
                  <p className="text-sm text-gold-600 dark:text-gold-400 font-semibold mt-1">${item.product.price}</p>

                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center border border-navy-900/15 dark:border-white/15 rounded-full">
                      <button onClick={() => handleQuantityChange(item._id, item.quantity - 1)} className="p-2 text-navy-900 dark:text-white"><Minus size={13} /></button>
                      <span className="w-8 text-center text-sm dark:text-white">{item.quantity}</span>
                      <button onClick={() => handleQuantityChange(item._id, item.quantity + 1)} className="p-2 text-navy-900 dark:text-white"><Plus size={13} /></button>
                    </div>
                    <button onClick={() => handleRemove(item._id)} className="text-navy-900/40 dark:text-white/40 hover:text-red-500 transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                <p className="font-semibold text-navy-900 dark:text-white shrink-0">${item.lineTotal.toFixed(2)}</p>
              </div>
            ))}
          </div>

          {/* Order summary */}
          <div className="lg:col-span-1">
            <div className="bg-navy-900/[0.02] dark:bg-white/5 rounded-xl2 p-6 sticky top-24">
              <h3 className="font-semibold text-navy-900 dark:text-white mb-4">Order Summary</h3>

              <form onSubmit={handleApplyCoupon} className="flex gap-2 mb-5">
                <div className="relative flex-1">
                  <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-900/30 dark:text-white/30" />
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Coupon code"
                    className="w-full h-10 pl-9 pr-3 text-sm rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white"
                  />
                </div>
                <button type="submit" className="px-4 h-10 rounded-lg bg-navy-900 dark:bg-gold-500 text-white dark:text-navy-900 text-sm font-medium">Apply</button>
              </form>

              {cart.couponCode && (
                <div className="flex items-center justify-between text-sm text-green-600 mb-4 bg-green-50 dark:bg-green-500/10 px-3 py-2 rounded-lg">
                  <span>Coupon &ldquo;{cart.couponCode}&rdquo; applied</span>
                  <button onClick={() => dispatch(removeCoupon())} className="text-xs underline">Remove</button>
                </div>
              )}

              <div className="space-y-2 text-sm border-t border-navy-900/10 dark:border-white/10 pt-4">
                <div className="flex justify-between text-navy-900/60 dark:text-white/60">
                  <span>Subtotal</span><span>${cart.itemsPrice?.toFixed(2)}</span>
                </div>
                {cart.discountAmount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span><span>-${cart.discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-navy-900/60 dark:text-white/60">
                  <span>Shipping</span><span>{cart.shippingPrice === 0 ? 'Free' : `$${cart.shippingPrice.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-navy-900/60 dark:text-white/60">
                  <span>Tax</span><span>${cart.taxPrice?.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-semibold text-navy-900 dark:text-white text-base border-t border-navy-900/10 dark:border-white/10 pt-3 mt-2">
                  <span>Total</span><span>${cart.totalPrice?.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={() => navigate('/checkout')}
                disabled={status === 'loading'}
                className="w-full h-12 mt-6 rounded-full bg-gold-500 hover:bg-gold-400 text-navy-900 font-semibold text-sm transition-colors"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
