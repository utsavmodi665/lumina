import { useState } from 'react';
import Hero from '../components/Hero.jsx';
import TrustMetrics from '../components/TrustMetrics.jsx';
import FeaturedDisplays from '../components/FeaturedDisplays.jsx';
import EstimatorPreview from '../components/EstimatorPreview.jsx';
import WhatsAppButton from '../components/WhatsAppButton.jsx';

export default function Home() {
  const [category, setCategory] = useState('All');
  return (
    <>
      <Hero />
      <TrustMetrics />
      <FeaturedDisplays category={category} />
      <EstimatorPreview category={category} onCategory={setCategory} />
      <section id="factory" className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-3xl font-bold text-emerald">Made in our factory</h2>
        <p className="mt-3 max-w-xl text-ink/80">Cabinet fabrication, module assembly, burn-in testing and calibration all happen under one roof, so every wall is checked before it ships.</p>
      </section>
      <WhatsAppButton />
    </>
  );
}
