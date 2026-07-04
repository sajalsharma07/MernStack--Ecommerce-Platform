import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import api from '../api/axios';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { formatPrice } from '../utils/format.js';

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: user?.name || '',
    address: '',
    city: '',
    postalCode: '',
    country: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const shipping = subtotal > 1999 ? 0 : 99;
  const tax = Math.round(subtotal * 0.18);
  const total = subtotal + shipping + tax;

  if (items.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const payload = {
        items: items.map(i => ({ product: i.product, qty: i.qty })),
        shippingAddress: form
      };
      const { data } = await api.post('/orders', payload);
      clearCart();
      navigate(`/orders/${data.data._id}`, { state: { justPlaced: true } });
    } catch (err) {
      setError(err.response?.data?.error || 'Could not place your order. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14">
      <p className="eyebrow mb-3">Step 2 of 2</p>
      <h1 className="font-display font-bold text-3xl mb-10">Checkout</h1>

      <div className="grid md:grid-cols-2 gap-12">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="font-mono text-xs uppercase tracking-wide text-slate block mb-1.5">Full name</label>
            <input
              required
              className="input-field"
              value={form.fullName}
              onChange={e => setForm({ ...form, fullName: e.target.value })}
            />
          </div>
          <div>
            <label className="font-mono text-xs uppercase tracking-wide text-slate block mb-1.5">Address</label>
            <input
              required
              className="input-field"
              value={form.address}
              onChange={e => setForm({ ...form, address: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="font-mono text-xs uppercase tracking-wide text-slate block mb-1.5">City</label>
              <input
                required
                className="input-field"
                value={form.city}
                onChange={e => setForm({ ...form, city: e.target.value })}
              />
            </div>
            <div>
              <label className="font-mono text-xs uppercase tracking-wide text-slate block mb-1.5">Postal code</label>
              <input
                required
                className="input-field"
                value={form.postalCode}
                onChange={e => setForm({ ...form, postalCode: e.target.value })}
              />
            </div>
          </div>
          <div>
            <label className="font-mono text-xs uppercase tracking-wide text-slate block mb-1.5">Country</label>
            <input
              required
              className="input-field"
              value={form.country}
              onChange={e => setForm({ ...form, country: e.target.value })}
            />
          </div>

          {error && <p className="font-mono text-sm text-rust">{error}</p>}

          <p className="font-mono text-xs text-slate pt-2">
            This is a demo checkout — no real payment is collected.
          </p>

          <button type="submit" disabled={loading} className="btn-primary w-full mt-2">
            {loading ? 'Placing order...' : `Place order — ${formatPrice(total)}`}
          </button>
        </form>

        <div>
          <p className="eyebrow mb-4">Order summary</p>
          <div className="divide-y divide-line border-t border-b border-line">
            {items.map(item => (
              <div key={item.product} className="flex justify-between items-center py-3 gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <img src={item.image} alt={item.name} className="w-12 h-12 object-cover bg-line/40 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm truncate">{item.name}</p>
                    <p className="font-mono text-xs text-slate">Qty {item.qty}</p>
                  </div>
                </div>
                <p className="font-mono text-sm shrink-0">{formatPrice(item.price * item.qty)}</p>
              </div>
            ))}
          </div>

          <div className="space-y-1.5 mt-4 font-mono text-sm">
            <div className="flex justify-between">
              <span className="text-slate">Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate">Shipping</span>
              <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate">GST (18%)</span>
              <span>{formatPrice(tax)}</span>
            </div>
            <div className="flex justify-between font-display text-base pt-2 border-t border-line mt-2">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
