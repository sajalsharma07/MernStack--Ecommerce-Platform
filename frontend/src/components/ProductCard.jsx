import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import { formatPrice } from '../utils/format.js';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="group relative flex flex-col">
      <Link to={`/product/${product._id}`} className="block overflow-hidden bg-line/40 aspect-square">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>

      <div className="pt-3 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="eyebrow">{product.category}</p>
          <Link to={`/product/${product._id}`}>
            <h3 className="font-display font-medium text-ink leading-snug truncate hover:text-rust transition-colors">
              {product.name}
            </h3>
          </Link>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between">
        <span className="price-tag">{formatPrice(product.price)}</span>
        <button
          onClick={() => addToCart(product, 1)}
          disabled={product.stock === 0}
          aria-label={`Add ${product.name} to cart`}
          className="w-8 h-8 flex items-center justify-center border border-ink text-ink hover:bg-ink hover:text-paper transition-colors disabled:opacity-30 disabled:pointer-events-none"
        >
          <Plus size={16} />
        </button>
      </div>
      {product.stock === 0 && (
        <p className="font-mono text-xs text-rust mt-1">Out of stock</p>
      )}
    </div>
  );
}
