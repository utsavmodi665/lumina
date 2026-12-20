import { Button } from '@lumina/shared-ui';

export const categories = ['All', 'Indoor', 'Outdoor', 'Rental'];

export default function EstimatorPreview({ category, onCategory }) {
  return (
    <section id="estimator" className="bg-gold-50">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-3xl font-bold text-emerald">Quick estimator</h2>
        <p className="mt-2 max-w-lg text-ink/80">Choose a display type. The full estimator, with size and pitch, arrives in the next release.</p>
        <div role="group" aria-label="Display category" className="mt-5 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => onCategory(c)}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold ${category === c ? 'border-emerald bg-emerald text-white' : 'border-gold-300 bg-white text-ink hover:bg-gold-100'}`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Button variant="gold" disabled aria-disabled="true" className="opacity-60">Calculate price</Button>
          <span className="text-sm text-ink/70">Coming soon</span>
        </div>
      </div>
    </section>
  );
}
