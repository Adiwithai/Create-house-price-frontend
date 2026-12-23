import { useEffect, useState } from 'react';
import { Home, Menu, X } from 'lucide-react';
import { checkBackendHealth } from '../services/api.js';

const LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Predict Price', href: '#predict' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [health, setHealth] = useState(null);

  useEffect(() => {
    let cancelled = false;
    checkBackendHealth().then((result) => {
      if (!cancelled) setHealth(result);
    });
    return () => { cancelled = true; };
  }, []);

  const status = health === null
    ? { dot: 'bg-slate-300', text: 'Checking API…' }
    : health.online && health.modelLoaded
      ? { dot: 'bg-emerald-500', text: 'API connected' }
      : { dot: 'bg-red-500', text: 'API offline' };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/85 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
           aria-label="Main navigation">
        <a href="#home" className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-blue-500 text-white shadow-card">
            <Home size={20} aria-hidden />
          </span>
          <span className="text-base font-extrabold tracking-tight sm:text-lg">
            House Price <span className="text-indigo-600">Prediction</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href}
               className="text-sm font-semibold text-slate-600 transition hover:text-indigo-600">
              {link.label}
            </a>
          ))}
          <span className="flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600"
                role="status" aria-live="polite">
            <span className={`h-2 w-2 rounded-full ${status.dot}`} aria-hidden />
            {status.text}
          </span>
        </div>

        <button type="button" className="rounded-lg p-2 text-slate-700 md:hidden"
                aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}
                onClick={() => setOpen((value) => !value)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-slate-100 bg-white px-4 py-3 md:hidden">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}
               className="block rounded-lg px-3 py-2.5 font-semibold text-slate-700 hover:bg-indigo-50">
              {link.label}
            </a>
          ))}
          <p className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-500">
            <span className={`h-2 w-2 rounded-full ${status.dot}`} aria-hidden />
            {status.text}
          </p>
        </div>
      )}
    </header>
  );
}
