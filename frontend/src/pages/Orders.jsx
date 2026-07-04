import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { formatPrice } from '../utils/format.js';

const statusColor = {
  Pending: 'text-slate',
  Processing: 'text-gold',
  Shipped: 'text-moss',
  Delivered: 'text-moss'
};

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/orders/myorders')
      .then(({ data }) => setOrders(data.data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14">
      <p className="eyebrow mb-3">Order history</p>
      <h1 className="font-display font-bold text-3xl mb-10">Your orders</h1>

      {loading && <p className="font-mono text-sm text-slate">Loading orders...</p>}

      {!loading && orders.length === 0 && (
        <div className="py-16 text-center">
          <p className="font-display text-xl mb-3">No orders yet.</p>
          <Link to="/" className="btn-secondary">Browse the catalog</Link>
        </div>
      )}

      <div className="space-y-3">
        {orders.map(order => (
          <Link
            key={order._id}
            to={`/orders/${order._id}`}
            className="flex items-center justify-between border border-line px-5 py-4 hover:border-ink transition-colors"
          >
            <div>
              <p className="font-mono text-xs text-slate">
                #{order._id.slice(-8).toUpperCase()} · {new Date(order.createdAt).toLocaleDateString()}
              </p>
              <p className="font-display mt-1">
                {order.items.length} item{order.items.length > 1 ? 's' : ''} · {formatPrice(order.totalPrice)}
              </p>
            </div>
            <span className={`font-mono text-sm ${statusColor[order.status] || 'text-slate'}`}>
              {order.status}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
