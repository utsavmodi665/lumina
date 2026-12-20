import { useEffect, useState } from 'react';
import { getFeatured, fallbackFeatured } from '../api/products.js';

export default function FeaturedDisplays({ category = 'All' }) {
  const [items, setItems] = useState(null);
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    let alive = true;
    getFeatured()
      .then((d) => alive && setItems(d))
      .catch(() => { if (alive) { setItems(fallbackFeatured); setOffline(true); } });
    return () => { alive = false; };
  }, []);

  const shown = (items ?? []).filter((p) => category === 'All' || p.category === category);

  return (
    <section id="displays" className="mx-auto max-w-6xl px-4 py-14">
      <h2 className="text-3xl font-bold text-emerald">Featured displays</h2>
      {offline && <p role="status" className="mt-2 text-sm text-gold-700">Showing sample displays. The product service is not reachable.</p>}
      {items === null && <p className="mt-6 text-ink/70">Loading displays…</p>}
      {items !== null && shown.length === 0 && <p className="mt-6 text-ink/70">No displays in this category yet. Pick another category above.</p>}
      <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {shown.map((p) => (
          <li key={p.id} className="rounded-lg border border-emerald-100 bg-white p-4">
            <div className="aspect-video rounded bg-emerald-50" aria-hidden="true" />
            <h3 className="mt-3 text-lg font-bold text-emerald">{p.name}</h3>
            <p className="text-sm text-ink/70">{p.category} · {p.pitch} · {p.size}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
