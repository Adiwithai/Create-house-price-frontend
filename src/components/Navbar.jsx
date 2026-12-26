import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { checkBackendHealth } from '../services/api.js';

const LINKS = [
  { label: 'Valuation', href: '#predict' },
  { label: 'How it works', href: '#how' },
  { label: 'The model', href: '#about' },
  { label: 'History', href: '#history' },
  { label: 'Monitoring', href: '#monitoring' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [health, setHealth] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(() => {
    try {
      const saved = localStorage.getItem('theme');
      if (saved) return saved === 'dark';
    } catch { /* ignore */ }
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  });
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch { /* ignore */ }
  }, [dark]);

  useEffect(() => {
    let cancelled = false;
    checkBackendHealth().then((r) => { if (!cancelled) setHealth(r); });
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { cancelled = true; window.removeEventListener('scroll', onScroll); };
  }, []);

  const online = health?.online && health?.modelLoaded;
  const statusText = health === null ? 'Checking model' : online ? 'Model online' : 'Model offline';

  return (
    <motion.header initial={{ y: -70, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-ivory/90 shadow-card backdrop-blur-xl' : 'bg-transparent'}`}>
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
           aria-label="Main navigation">
        <a href="#home" className="flex items-baseline gap-2.5">
          <span className="flex h-9 w-9 translate-y-1 items-center justify-center rounded-full bg-forest-800 font-display text-lg font-bold text-brass-300">H</span>
          <span className="font-display text-xl font-semibold tracking-tight text-forest-900">
            House Price <em className="text-brass-600">Prediction</em>
          </span>
        </a>
        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href}
               className="relative text-sm font-semibold text-forest-800/80 transition hover:text-forest-900 after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-brass-500 after:transition-all hover:after:w-full">
              {link.label}
            </a>
          ))}
          <span className="flex items-center gap-2 rounded-full bg-forest-800/5 px-3 py-1.5 text-xs font-bold text-forest-800 ring-1 ring-forest-800/10"
                role="status" aria-live="polite">
            <span className="relative flex h-2 w-2">
              <span className={`absolute h-full w-full animate-ping rounded-full opacity-60 ${online ? 'bg-emerald-500' : 'bg-red-400'}`} />
              <span className={`relative h-2 w-2 rounded-full ${health === null ? 'bg-slate-400' : online ? 'bg-emerald-500' : 'bg-red-400'}`} />
            </span>
            {statusText}
          </span>
          <button onClick={() => setDark(!dark)} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-forest-800/5 ring-1 ring-forest-800/10 transition hover:bg-forest-800/10 dark:bg-white/10 dark:ring-white/15">
            {dark ? <Sun size={17} aria-hidden /> : <Moon size={17} aria-hidden />}
          </button>
          <motion.a href="#predict" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
            className="group inline-flex items-center gap-1.5 rounded-full bg-forest-800 px-5 py-2.5 text-sm font-bold text-ivory shadow-card transition hover:bg-forest-700">
            Value a home
            <ArrowUpRight size={16} className="text-brass-300 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          </motion.a>
        </div>
        <button type="button" className="rounded-lg p-2 text-forest-900 md:hidden"
                aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}
                onClick={() => setOpen((v) => !v)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-forest-900/10 bg-ivory/95 px-4 py-3 backdrop-blur-xl md:hidden">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}
               className="block rounded-xl px-3 py-2.5 font-semibold text-forest-900 hover:bg-sand">
              {link.label}
            </a>
          ))}
          <p className="px-3 py-2 text-xs font-bold text-forest-800/60">{statusText}</p>
        </div>
      )}
    </motion.header>
  );
}
