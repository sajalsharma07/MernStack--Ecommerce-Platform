import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, User, Search, LogOut, Package } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  function handleSearch(e) {
    e.preventDefault();
    navigate(query ? `/?search=${encodeURIComponent(query)}` : '/');
  }

  return (
    <header className="sticky top-0 z-40 bg-paper/95 backdrop-blur border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 gap-6">
          <Link to="/" className="font-display font-bold text-xl tracking-tight shrink-0">
            DEPOT<span className="text-rust">.</span>
          </Link>

          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md relative">
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search the catalog..."
              className="input-field pr-10 py-2 text-sm"
            />
            <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-slate">
              <Search size={16} />
            </button>
          </form>

          <nav className="flex items-center gap-5 font-mono text-sm">
            {user ? (
              <>
                <Link to="/orders" className="hidden sm:flex items-center gap-1.5 hover:text-rust transition-colors">
                  <Package size={17} />
                  <span>Orders</span>
                </Link>
                <span className="hidden sm:flex items-center gap-1.5 text-slate">
                  <User size={17} />
                  {user.name.split(' ')[0]}
                </span>
                <button
                  onClick={() => { logout(); navigate('/'); }}
                  className="flex items-center gap-1.5 hover:text-rust transition-colors"
                >
                  <LogOut size={17} />
                  <span className="hidden sm:inline">Log out</span>
                </button>
              </>
            ) : (
              <Link to="/login" className="flex items-center gap-1.5 hover:text-rust transition-colors">
                <User size={17} />
                <span>Log in</span>
              </Link>
            )}

            <Link to="/cart" className="relative flex items-center hover:text-rust transition-colors">
              <ShoppingBag size={19} />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-rust text-paper text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                  {itemCount > 9 ? '9+' : itemCount}
                </span>
              )}
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
