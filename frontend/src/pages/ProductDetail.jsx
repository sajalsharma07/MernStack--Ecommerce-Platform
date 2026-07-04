import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, ArrowLeft } from 'lucide-react';
import api from '../api/axios';
import { useCart } from '../context/CartContext.jsx';
import { formatPrice } from '../utils/format.js';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError('');
    setAdded(false);
    api
      .get(`/products/${id}`)
      .then(({ data }) => {
        setProduct(data.data);
        setQty(1);
      })
      .catch(() => setError('Product not found.'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <p className="font-mono text-sm text-slate py-24 text-center">Loading item...</p>;
  }

  if (error || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-24 text-center">
        <p className="font-display text-xl mb-4">{error || 'Item not found.'}</p>
        <Link to="/" className="btn-secondary">Back to catalog</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1.5 font-mono text-sm text-slate hover:text-ink transition-colors mb-8"
      >
        <ArrowLeft size={15} /> Back
      </button>

      <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
        <div className="bg-line/40 aspect-square overflow-hidden">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </div>

        <div className="flex flex-col">
          <p className="eyebrow mb-3">{product.category} · SKU {product.sku}</p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl leading-tight">{product.name}</h1>

          <div className="flex items-center gap-1.5 mt-3">
            <Star size={16} className="fill-gold text-gold" />
            <span className="font-mono text-sm">{product.rating.toFixed(1)}</span>
          </div>

          <p className="text-slate mt-5 leading-relaxed max-w-md">{product.description}</p>

          <div className="mt-8 flex items-center gap-4">
            <span className="price-tag text-base px-3 py-1.5">{formatPrice(product.price)}</span>
            <span className="font-mono text-xs text-slate">
              {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
            </span>
          </div>

          {product.stock > 0 && (
            <div className="mt-6 flex items-center gap-3">
              <div className="flex items-center border border-line">
                <button
                  onClick={() => setQty(q => Math.max(1, q - 1))}
                  className="w-9 h-10 flex items-center justify-center hover:bg-line/40 transition-colors font-mono"
                >
                  −
                </button>
                <span className="w-10 text-center font-mono">{qty}</span>
                <button
                  onClick={() => setQty(q => Math.min(product.stock, q + 1))}
                  className="w-9 h-10 flex items-center justify-center hover:bg-line/40 transition-colors font-mono"
                >
                  +
                </button>
              </div>

              <button
                onClick={() => {
                  addToCart(product, qty);
                  setAdded(true);
                }}
                className="btn-primary flex-1"
              >
                {added ? 'Added ✓' : 'Add to cart'}
              </button>
            </div>
          )}

          {added && (
            <Link to="/cart" className="font-mono text-xs text-rust underline mt-3">
              View cart
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
