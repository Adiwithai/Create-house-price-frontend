import { ArrowRight, BrainCircuit, Gauge, Sparkles, TrendingUp } from 'lucide-react';
import HouseIllustration from '../assets/HouseIllustration.jsx';

const STATS = [
  { value: '1,458', label: 'houses trained on' },
  { value: '0.87', label: 'cross-validated R²' },
  { value: '~$19.8k', label: 'average error (MAE)' },
  { value: '<1s', label: 'prediction time' },
];

export default function Hero() {
  return (
    <section id="home" className="aurora relative overflow-hidden text-white">
      <div className="pointer-events-none absolute inset-0 opacity-[0.13]"
           style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)', backgroundSize: '72px 72px', maskImage: 'radial-gradient(70% 60% at 50% 35%, black, transparent)' }}
           aria-hidden />
      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-36 sm:px-6 lg:px-8 lg:pb-28 lg:pt-44">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="animate-fade-up">
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-cyan-200">
              <Sparkles size={14} aria-hidden /> AI-powered valuation
            </span>
            <h1 className="mt-6 font-display text-5xl font-extrabold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
              Know what a home is <span className="text-gradient">really worth.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
              Seven details in, one data-driven estimate out. Our Machine Learning
              model learned from 1,458 real house sales to price yours in under a second.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a href="#predict"
                 className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-aurora-violet to-indigo-500 px-7 py-4 font-bold text-white shadow-xl shadow-indigo-600/40 transition hover:shadow-indigo-500/60 focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-300/50">
                Predict House Price
                <ArrowRight size={18} className="transition group-hover:translate-x-1" aria-hidden />
              </a>
              <a href="#how" className="glass rounded-full px-7 py-4 font-bold text-white transition hover:bg-white/15">
                How it works
              </a>
            </div>
            <dl className="mt-14 grid max-w-xl grid-cols-2 gap-6 sm:grid-cols-4">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <dt className="font-display text-2xl font-bold">{stat.value}</dt>
                  <dd className="mt-1 text-xs font-medium leading-snug text-slate-400">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative animate-fade-up">
            <div className="glass overflow-hidden rounded-[2rem] p-2 shadow-2xl shadow-black/40">
              <div className="overflow-hidden rounded-[1.6rem]">
                <HouseIllustration />
              </div>
              <div className="flex items-center justify-between px-5 py-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Live model</p>
                  <p className="font-display font-bold">Linear Regression · log target</p>
                </div>
                <span className="flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-bold text-emerald-300">
                  <TrendingUp size={14} aria-hidden /> CV RMSLE 0.156
                </span>
              </div>
            </div>
            <div className="glass absolute -left-4 top-8 hidden animate-float items-center gap-3 rounded-2xl px-4 py-3 shadow-xl sm:flex">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-400/20 text-cyan-300">
                <Gauge size={18} aria-hidden />
              </span>
              <div>
                <p className="text-xs text-slate-400">Quality score</p>
                <p className="font-display text-sm font-bold">7 / 10 · Above average</p>
              </div>
            </div>
            <div className="glass absolute -bottom-6 right-6 hidden animate-float items-center gap-3 rounded-2xl px-4 py-3 shadow-xl [animation-delay:1.2s] sm:flex">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-400/20 text-violet-300">
                <BrainCircuit size={18} aria-hidden />
              </span>
              <div>
                <p className="text-xs text-slate-400">Example estimate</p>
                <p className="font-display text-sm font-bold">$229,789.97 USD</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
