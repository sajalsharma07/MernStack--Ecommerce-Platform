import { useEffect, useState } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import api from '../api/axios';
import { formatPrice } from '../utils/format.js';

export default function OrderDetail() {
  const { id } = useParams();
  const location = useLocation();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get(`/orders/${id}`)
      .then(({ data }) => setOrder(data.data))
      .catch(() => setError('Order not found.'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="font-mono text-sm text-slate py-24 text-center">Loading order...</p>;

  if (error || !order) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-24 text-center">
        <p className="font-display text-xl mb-4">{error}</p>
        <Link to="/orders" className="btn-secondary">Back to orders</Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-14">
      {location.state?.justPlaced && (
        <div className="flex items-center gap-2 bg-moss/10 text-moss px-4 py-3 mb-8 font-mono text-sm">
          <CheckCircle2 size={18} />
          Order placed successfully.
        </div>
      )}

      <p className="eyebrow mb-3">Order #{order._id.slice(-8).toUpperCase()}</p>
      <h1 className="font-display font-bold text-3xl mb-2">
        {order.status}
      </h1>
      <p className="text-slate mb-10 text-sm">
        Placed {new Date(order.createdAt).toLocaleDateString()} at{' '}
        {new Date(order.createdAt).toLocaleTimeString()}
      </p>

      <p className="eyebrow mb-4">Items</p>
      <div className="divide-y divide-line border-t border-b border-line mb-8">
        {order.items.map((item, idx) => (
          <div key={idx} className="flex items-center gap-4 py-4">
            <img src={item.image} alt={item.name} className="w-16 h-16 object-cover bg-line/40" />
            <div className="flex-1 min-w-0">
              <p className="truncate">{item.name}</p>
              <p className="font-mono text-xs text-slate">Qty {item.qty}</p>
            </div>
            <p className="font-mono text-sm">{formatPrice(item.price * item.qty)}</p>
          </div>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 gap-8">
        <div>
          <p className="eyebrow mb-3">Shipping to</p>
          <p className="text-sm leading-relaxed">
            {order.shippingAddress.fullName}<br />
            {order.shippingAddress.address}<br />
            {order.shippingAddress.city}, {order.shippingAddress.postalCode}<br />
            {order.shippingAddress.country}
          </p>
        </div>
        <div className="font-mono text-sm space-y-1.5">
          <div className="flex justify-between">
            <span className="text-slate">Subtotal</span>
            <span>{formatPrice(order.itemsPrice)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate">Shipping</span>
            <span>{order.shippingPrice === 0 ? 'Free' : formatPrice(order.shippingPrice)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate">GST (18%)</span>
            <span>{formatPrice(order.taxPrice)}</span>
          </div>
          <div className="flex justify-between font-display text-base pt-2 border-t border-line mt-2">
            <span>Total</span>
            <span>{formatPrice(order.totalPrice)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
