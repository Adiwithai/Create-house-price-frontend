import { useEffect, useState } from 'react';
import { ArrowUpRight, Home, Menu, X } from 'lucide-react';
import { checkBackendHealth } from '../services/api.js';

const LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Predict', href: '#predict' },
  { label: 'How it works', href: '#how' },
  { label: 'About', href: '#about' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [health, setHealth] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let cancelled = false;
    checkBackendHealth().then((r) => { if (!cancelled) setHealth(r); });
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { cancelled = true; window.removeEventListener('scroll', onScroll); };
  }, []);

  const online = health?.online && health?.modelLoaded;
  const statusText = health === null ? 'Checking API' : online ? 'AI model online' : 'API offline';

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-navy-950/85 shadow-lg shadow-black/20 backdrop-blur-xl' : 'bg-transparent'}`}>
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
           aria-label="Main navigation">
        <a href="#home" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-aurora-violet to-aurora-cyan text-white shadow-lg shadow-indigo-500/40">
            <Home size={19} aria-hidden />
          </span>
          <span className="font-display text-base font-bold tracking-tight text-white sm:text-lg">
            House Price <span className="text-gradient">Prediction</span>
          </span>
        </a>

        <div className="hidden items-center gap-9 md:flex">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href}
               className="text-sm font-medium text-slate-300 transition hover:text-white">
              {link.label}
            </a>
          ))}
          <span className="glass flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold text-slate-200"
                role="status" aria-live="polite">
            <span className={`relative flex h-2 w-2`}>
              <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 ${online ? 'bg-emerald-400' : 'bg-red-400'}`} />
              <span className={`relative inline-flex h-2 w-2 rounded-full ${health === null ? 'bg-slate-400' : online ? 'bg-emerald-400' : 'bg-red-400'}`} />
            </span>
            {statusText}
          </span>
          <a href="#predict"
             className="group inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-navy-900 transition hover:bg-indigo-100">
            Predict price
            <ArrowUpRight size={16} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          </a>
        </div>

        <button type="button" className="rounded-lg p-2 text-white md:hidden"
                aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}
                onClick={() => setOpen((v) => !v)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-navy-950/95 px-4 py-3 backdrop-blur-xl md:hidden">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}
               className="block rounded-xl px-3 py-2.5 font-semibold text-slate-200 hover:bg-white/10">
              {link.label}
            </a>
          ))}
          <p className="px-3 py-2 text-xs font-semibold text-slate-400">{statusText}</p>
        </div>
      )}
    </header>
  );
}
