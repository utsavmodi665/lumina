const metrics = [
  { value: '10+', label: 'years building displays' },
  { value: '500+', label: 'walls installed' },
  { value: '1', label: 'factory, start to finish' },
];

export default function TrustMetrics() {
  return (
    <section aria-label="Track record" className="bg-emerald text-white">
      <dl className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-8 text-center sm:grid-cols-3">
        {metrics.map((m) => (
          <div key={m.label}>
            <dt className="sr-only">{m.label}</dt>
            <dd className="font-display text-4xl font-extrabold text-gold-100">{m.value}</dd>
            <dd className="text-sm text-emerald-100">{m.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
