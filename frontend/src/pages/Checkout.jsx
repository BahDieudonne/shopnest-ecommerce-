import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { CreditCard, Smartphone, Truck as TruckIcon, Check } from 'lucide-react';
import api from '../api/axios';
import { clearCartState } from '../store/slices/cartSlice';

const steps = ['Shipping', 'Payment', 'Review'];

const Checkout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { cart } = useSelector((s) => s.cart);
  const { user } = useSelector((s) => s.auth);
  const [step, setStep] = useState(0);
  const [sameAsShipping, setSameAsShipping] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [placing, setPlacing] = useState(false);
  const [savedAddresses, setSavedAddresses] = useState([]);

  const shippingForm = useForm({
    defaultValues: { fullName: user?.name || '', phone: '', street: '', city: '', state: '', postalCode: '', country: 'Cameroon' }
  });
  const billingForm = useForm({
    defaultValues: { fullName: '', phone: '', street: '', city: '', state: '', postalCode: '', country: 'Cameroon' }
  });

  useEffect(() => {
    if (!cart?.items?.length) {
      navigate('/cart');
    }
  }, [cart, navigate]);

  useEffect(() => {
    api.get('/auth/addresses').then(({ data }) => {
      setSavedAddresses(data.addresses);
      const def = data.addresses.find((a) => a.isDefault) || data.addresses[0];
      if (def) shippingForm.reset(def);
    }).catch(() => {});
  }, []);

  const handleShippingSubmit = () => setStep(1);
  const handlePaymentSubmit = () => setStep(2);

  const handlePlaceOrder = async () => {
    setPlacing(true);
    try {
      const shippingAddress = shippingForm.getValues();
      const billingAddress = sameAsShipping ? shippingAddress : billingForm.getValues();

      const { data } = await api.post('/orders', {
        shippingAddress,
        billingAddress,
        paymentMethod
      });

      // For card/mobile money we simulate immediate payment confirmation
      if (paymentMethod !== 'cash_on_delivery') {
        await api.put(`/orders/${data.order._id}/pay`, {
          paymentResult: { id: `SIM-${Date.now()}`, status: 'succeeded' }
        });
      }

      dispatch(clearCartState());
      toast.success('Order placed successfully!');
      navigate(`/order-confirmation/${data.order._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not place order');
    } finally {
      setPlacing(false);
    }
  };

  if (!cart?.items?.length) return null;

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="font-display text-3xl font-bold text-navy-900 dark:text-white mb-8">Checkout</h1>

      {/* Stepper */}
      <div className="flex items-center gap-4 mb-10">
        {steps.map((label, i) => (
          <div key={label} className="flex items-center gap-2">
            <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold ${
              i <= step ? 'bg-gold-500 text-navy-900' : 'bg-navy-900/10 dark:bg-white/10 text-navy-900/40 dark:text-white/40'
            }`}>
              {i < step ? <Check size={14} /> : i + 1}
            </div>
            <span className={`text-sm ${i <= step ? 'text-navy-900 dark:text-white font-medium' : 'text-navy-900/40 dark:text-white/40'}`}>{label}</span>
            {i < steps.length - 1 && <div className="w-10 h-px bg-navy-900/10 dark:bg-white/10 mx-2" />}
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2">
          {/* Step 1: Shipping */}
          {step === 0 && (
            <form onSubmit={shippingForm.handleSubmit(handleShippingSubmit)} className="space-y-4">
              <h3 className="font-semibold text-navy-900 dark:text-white mb-2">Shipping Address</h3>

              {savedAddresses.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {savedAddresses.map((addr) => (
                    <button
                      type="button"
                      key={addr._id}
                      onClick={() => shippingForm.reset(addr)}
                      className="text-xs px-3 py-2 rounded-lg border border-navy-900/10 dark:border-white/10 dark:text-white hover:border-gold-500"
                    >
                      {addr.label}: {addr.street}, {addr.city}
                    </button>
                  ))}
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-4">
                <input {...shippingForm.register('fullName', { required: true })} placeholder="Full name" className="h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm" />
                <input {...shippingForm.register('phone', { required: true })} placeholder="Phone number" className="h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm" />
              </div>
              <input {...shippingForm.register('street', { required: true })} placeholder="Street address" className="w-full h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm" />
              <div className="grid sm:grid-cols-3 gap-4">
                <input {...shippingForm.register('city', { required: true })} placeholder="City" className="h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm" />
                <input {...shippingForm.register('state', { required: true })} placeholder="State / Region" className="h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm" />
                <input {...shippingForm.register('postalCode')} placeholder="Postal code" className="h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm" />
              </div>
              <input {...shippingForm.register('country', { required: true })} placeholder="Country" className="w-full h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm" />

              <label className="flex items-center gap-2 text-sm text-navy-900/70 dark:text-white/70 pt-2">
                <input type="checkbox" checked={sameAsShipping} onChange={(e) => setSameAsShipping(e.target.checked)} className="rounded" />
                Billing address is the same as shipping
              </label>

              {!sameAsShipping && (
                <div className="space-y-4 pt-2 border-t border-navy-900/10 dark:border-white/10 mt-4">
                  <h3 className="font-semibold text-navy-900 dark:text-white pt-2">Billing Address</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <input {...billingForm.register('fullName', { required: !sameAsShipping })} placeholder="Full name" className="h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm" />
                    <input {...billingForm.register('phone', { required: !sameAsShipping })} placeholder="Phone number" className="h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm" />
                  </div>
                  <input {...billingForm.register('street', { required: !sameAsShipping })} placeholder="Street address" className="w-full h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm" />
                  <div className="grid sm:grid-cols-3 gap-4">
                    <input {...billingForm.register('city', { required: !sameAsShipping })} placeholder="City" className="h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm" />
                    <input {...billingForm.register('state', { required: !sameAsShipping })} placeholder="State" className="h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm" />
                    <input {...billingForm.register('postalCode')} placeholder="Postal code" className="h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm" />
                  </div>
                </div>
              )}

              <button type="submit" className="h-12 px-8 rounded-full bg-navy-900 dark:bg-gold-500 text-white dark:text-navy-900 font-semibold text-sm mt-4">
                Continue to Payment
              </button>
            </form>
          )}

          {/* Step 2: Payment */}
          {step === 1 && (
            <div className="space-y-4">
              <h3 className="font-semibold text-navy-900 dark:text-white mb-2">Payment Method</h3>
              {[
                { id: 'card', label: 'Credit / Debit Card', icon: CreditCard, desc: 'Pay securely with Visa, Mastercard, or Amex' },
                { id: 'mobile_money', label: 'Mobile Money', icon: Smartphone, desc: 'Pay with MTN or Orange Money' },
                { id: 'cash_on_delivery', label: 'Cash on Delivery', icon: TruckIcon, desc: 'Pay when your order arrives' }
              ].map(({ id, label, icon: Icon, desc }) => (
                <button
                  key={id}
                  onClick={() => setPaymentMethod(id)}
                  className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-colors ${
                    paymentMethod === id ? 'border-gold-500 bg-gold-500/5' : 'border-navy-900/10 dark:border-white/10'
                  }`}
                >
                  <Icon size={20} className="text-navy-900 dark:text-white shrink-0" />
                  <div>
                    <p className="font-medium text-sm text-navy-900 dark:text-white">{label}</p>
                    <p className="text-xs text-navy-900/50 dark:text-white/50">{desc}</p>
                  </div>
                </button>
              ))}

              {paymentMethod === 'card' && (
                <div className="grid sm:grid-cols-2 gap-4 pt-2">
                  <input placeholder="Card number (demo)" className="sm:col-span-2 h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm" />
                  <input placeholder="MM / YY" className="h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm" />
                  <input placeholder="CVC" className="h-11 px-4 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm" />
                </div>
              )}

              <div className="flex gap-3 pt-4">
                <button onClick={() => setStep(0)} className="h-12 px-6 rounded-full border border-navy-900/15 dark:border-white/15 text-navy-900 dark:text-white text-sm font-semibold">Back</button>
                <button onClick={handlePaymentSubmit} className="h-12 px-8 rounded-full bg-navy-900 dark:bg-gold-500 text-white dark:text-navy-900 font-semibold text-sm">Review Order</button>
              </div>
            </div>
          )}

          {/* Step 3: Review */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-navy-900 dark:text-white mb-2">Shipping to</h3>
                <p className="text-sm text-navy-900/60 dark:text-white/60">
                  {shippingForm.getValues('fullName')}, {shippingForm.getValues('street')}, {shippingForm.getValues('city')}, {shippingForm.getValues('state')}, {shippingForm.getValues('country')}
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-navy-900 dark:text-white mb-2">Payment method</h3>
                <p className="text-sm text-navy-900/60 dark:text-white/60 capitalize">{paymentMethod.replace('_', ' ')}</p>
              </div>
              <div>
                <h3 className="font-semibold text-navy-900 dark:text-white mb-3">Items</h3>
                <div className="space-y-3">
                  {cart.items.map((item) => (
                    <div key={item._id} className="flex justify-between text-sm">
                      <span className="text-navy-900/70 dark:text-white/70">{item.product.name} × {item.quantity}</span>
                      <span className="text-navy-900 dark:text-white font-medium">${item.lineTotal.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button onClick={() => setStep(1)} className="h-12 px-6 rounded-full border border-navy-900/15 dark:border-white/15 text-navy-900 dark:text-white text-sm font-semibold">Back</button>
                <button
                  onClick={handlePlaceOrder}
                  disabled={placing}
                  className="h-12 px-8 rounded-full bg-gold-500 hover:bg-gold-400 text-navy-900 font-semibold text-sm disabled:opacity-60"
                >
                  {placing ? 'Placing order...' : 'Place Order'}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Order summary sidebar */}
        <div>
          <div className="bg-navy-900/[0.02] dark:bg-white/5 rounded-xl2 p-6 sticky top-24">
            <h3 className="font-semibold text-navy-900 dark:text-white mb-4">Order Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-navy-900/60 dark:text-white/60"><span>Subtotal</span><span>${cart.itemsPrice?.toFixed(2)}</span></div>
              {cart.discountAmount > 0 && <div className="flex justify-between text-green-600"><span>Discount</span><span>-${cart.discountAmount.toFixed(2)}</span></div>}
              <div className="flex justify-between text-navy-900/60 dark:text-white/60"><span>Shipping</span><span>{cart.shippingPrice === 0 ? 'Free' : `$${cart.shippingPrice.toFixed(2)}`}</span></div>
              <div className="flex justify-between text-navy-900/60 dark:text-white/60"><span>Tax</span><span>${cart.taxPrice?.toFixed(2)}</span></div>
              <div className="flex justify-between font-semibold text-navy-900 dark:text-white text-base border-t border-navy-900/10 dark:border-white/10 pt-3 mt-2">
                <span>Total</span><span>${cart.totalPrice?.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
