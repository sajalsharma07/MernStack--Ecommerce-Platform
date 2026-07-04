import { Link, useNavigate } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { formatPrice } from '../utils/format.js';

export default function Cart() {
  const { items, updateQty, removeFromCart, subtotal } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  function handleCheckout() {
    navigate(user ? '/checkout' : '/login', { state: { from: '/checkout' } });
  }

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-24 text-center">
        <p className="font-display text-2xl mb-3">Your cart is empty.</p>
        <p className="text-slate mb-8">Add something from the catalog to see it here.</p>
        <Link to="/" className="btn-primary">Browse the catalog</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14">
      <p className="eyebrow mb-3">{items.length} item{items.length > 1 ? 's' : ''}</p>
      <h1 className="font-display font-bold text-3xl mb-10">Your cart</h1>

      <div className="divide-y divide-line border-t border-b border-line">
        {items.map(item => (
          <div key={item.product} className="flex items-center gap-4 py-5">
            <img src={item.image} alt={item.name} className="w-20 h-20 object-cover bg-line/40 shrink-0" />
            <div className="min-w-0 flex-1">
              <Link to={`/product/${item.product}`} className="font-display hover:text-rust transition-colors truncate block">
                {item.name}
              </Link>
              <span className="price-tag mt-2">{formatPrice(item.price)}</span>
            </div>

            <div className="flex items-center border border-line shrink-0">
              <button
                onClick={() => updateQty(item.product, item.qty - 1)}
                className="w-8 h-9 flex items-center justify-center hover:bg-line/40 font-mono"
              >
                −
              </button>
              <span className="w-9 text-center font-mono text-sm">{item.qty}</span>
              <button
                onClick={() => updateQty(item.product, item.qty + 1)}
                className="w-8 h-9 flex items-center justify-center hover:bg-line/40 font-mono"
              >
                +
              </button>
            </div>

            <p className="font-mono text-sm w-16 text-right shrink-0">{formatPrice(item.price * item.qty)}</p>

            <button
              onClick={() => removeFromCart(item.product)}
              aria-label={`Remove ${item.name}`}
              className="text-slate hover:text-rust transition-colors shrink-0"
            >
              <Trash2 size={17} />
            </button>
          </div>
        ))}
      </div>

      <div className="flex justify-end mt-8">
        <div className="w-full sm:w-72">
          <div className="flex justify-between font-mono text-sm mb-2">
            <span className="text-slate">Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <p className="font-mono text-xs text-slate mb-5">Shipping and tax calculated at checkout.</p>
          <button onClick={handleCheckout} className="btn-primary w-full">
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
