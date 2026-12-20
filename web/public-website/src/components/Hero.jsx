import { Button } from '@lumina/shared-ui';
import LedWall from './LedWall.jsx';

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-2 md:items-center md:py-20">
      <div>
        <h1 className="text-4xl font-extrabold leading-tight text-emerald md:text-5xl">
          LED walls built in our factory, installed at your venue
        </h1>
        <p className="mt-4 max-w-md text-lg text-ink/80">
          We design, assemble and test every panel ourselves, so you get a single price and a single team to call.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button variant="gold" href="#estimator">Estimate your wall</Button>
          <Button variant="outline" href="#displays">See displays</Button>
        </div>
      </div>
      <LedWall />
    </section>
  );
}
