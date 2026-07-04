import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../api/axios';
import ProductCard from '../components/ProductCard.jsx';

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const category = searchParams.get('category') || '';
  const search = searchParams.get('search') || '';
  const sort = searchParams.get('sort') || '';

  useEffect(() => {
    api.get('/products/categories').then(({ data }) => setCategories(data.data)).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    setError('');
    const params = {};
    if (category) params.category = category;
    if (search) params.search = search;
    if (sort) params.sort = sort;
    params.limit = 50;

    api
      .get('/products', { params })
      .then(({ data }) => setProducts(data.data))
      .catch(() => setError('Could not load products. Is the backend running?'))
      .finally(() => setLoading(false));
  }, [category, search, sort]);

  function updateParam(key, value) {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      {/* Hero */}
      <section className="pt-14 pb-10 border-b border-line">
        <p className="eyebrow mb-3">Catalog — {products.length} items</p>
        <h1 className="font-display font-bold text-4xl sm:text-5xl max-w-2xl leading-[1.05]">
          Everyday goods, {search ? (
            <>matched to <span className="text-rust">"{search}"</span></>
          ) : (
            <>chosen <span className="text-rust">on purpose</span>.</>
          )}
        </h1>
        <p className="mt-4 text-slate max-w-md">
          Fifty items across six departments. Nothing dropshipped, nothing trend-chased — just things built to be used.
        </p>
      </section>

      {/* Filter bar */}
      <section className="flex flex-wrap items-center gap-2 py-6 border-b border-line font-mono text-sm">
        <button
          onClick={() => updateParam('category', '')}
          className={`px-3 py-1.5 border transition-colors ${
            !category ? 'bg-ink text-paper border-ink' : 'border-line hover:border-ink'
          }`}
        >
          All
        </button>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => updateParam('category', cat)}
            className={`px-3 py-1.5 border transition-colors ${
              category === cat ? 'bg-ink text-paper border-ink' : 'border-line hover:border-ink'
            }`}
          >
            {cat}
          </button>
        ))}

        <select
          value={sort}
          onChange={e => updateParam('sort', e.target.value)}
          className="ml-auto border border-line bg-paper px-3 py-1.5 focus:border-ink transition-colors"
        >
          <option value="">Sort: Newest</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
          <option value="name">Name: A–Z</option>
        </select>
      </section>

      {/* Grid */}
      <section className="py-10">
        {loading && (
          <p className="font-mono text-sm text-slate py-16 text-center">Loading catalog...</p>
        )}
        {error && (
          <p className="font-mono text-sm text-rust py-16 text-center">{error}</p>
        )}
        {!loading && !error && products.length === 0 && (
          <div className="py-24 text-center">
            <p className="font-display text-xl mb-2">No items match that.</p>
            <p className="text-slate text-sm">Try clearing the search or picking a different department.</p>
          </div>
        )}
        {!loading && !error && products.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-10">
            {products.map(p => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
