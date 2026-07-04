export default function Footer() {
  return (
    <footer className="border-t border-line mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row justify-between gap-4">
        <div>
          <p className="font-display font-bold text-lg">
            DEPOT<span className="text-rust">.</span>
          </p>
          <p className="eyebrow mt-1">General goods, plainly sold.</p>
        </div>
        <p className="font-mono text-xs text-slate self-end">
          Demo storefront — no real payments are processed.
        </p>
      </div>
    </footer>
  );
}
