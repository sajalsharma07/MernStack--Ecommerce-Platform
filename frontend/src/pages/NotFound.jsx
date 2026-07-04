import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-32 text-center">
      <p className="eyebrow mb-3">404</p>
      <h1 className="font-display font-bold text-3xl mb-4">That page doesn't exist.</h1>
      <p className="text-slate mb-8">It may have been moved, or the link was mistyped.</p>
      <Link to="/" className="btn-primary">Back to the catalog</Link>
    </div>
  );
}
