import { useState } from 'react';
import Button from './Button.jsx';

const defaultLinks = [
  { label: 'Displays', href: '#displays' },
  { label: 'Estimator', href: '#estimator' },
  { label: 'Factory', href: '#factory' },
  { label: 'Contact', href: '#contact' },
];

export default function Header({ links = defaultLinks, brand = 'Lumina' }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-emerald-100 bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a href="/" className="font-display text-xl font-bold text-emerald">{brand}</a>
        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-ink hover:text-gold">{l.label}</a>
          ))}
          <Button variant="gold" href="#estimator">Get a quote</Button>
        </nav>
        <button
          type="button"
          className="rounded-md p-2 text-emerald md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="flex flex-col gap-1 border-t border-emerald-100 px-4 py-3 md:hidden">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded px-2 py-2 text-ink hover:bg-emerald-50">{l.label}</a>
          ))}
          <Button variant="gold" href="#estimator" className="mt-2">Get a quote</Button>
        </nav>
      )}
    </header>
  );
}
