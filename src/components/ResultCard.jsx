import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Info, RotateCcw } from 'lucide-react';

const LABELS = {
  OverallQual: 'Overall Quality', GrLivArea: 'Living Area (sq ft)',
  GarageCars: 'Garage Capacity', TotalBsmtSF: 'Basement (sq ft)',
  FullBath: 'Full Bathrooms', TotRmsAbvGrd: 'Total Rooms', YearBuilt: 'Year Built',
};

export function formatPrice(price, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency', currency, minimumFractionDigits: 2,
  }).format(price);
}

function useCountUp(target, duration = 1100) {
  const [value, setValue] = useState(0);
  const raf = useRef(null);
  useEffect(() => {
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(target * eased);
      if (t < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [target, duration]);
  return value;
}

export default function ResultCard({ result, submitted, onReset }) {
  const price = result.predicted_price;
  const animated = useCountUp(price);
  // Typical Ames range for the gauge: $35k – $755k (training data)
  const pct = Math.min(100, Math.max(2, ((price - 35000) / (755000 - 35000)) * 100));
  const perSqFt = submitted.GrLivArea > 0 ? price / submitted.GrLivArea : null;

  return (
    <section aria-live="polite"
             className="aurora animate-fade-up overflow-hidden rounded-[2rem] p-6 text-white shadow-2xl shadow-navy-900/40 sm:p-9">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-emerald-300">
          <CheckCircle2 size={18} aria-hidden /> Prediction successful
        </p>
        <span className="glass rounded-full px-3.5 py-1.5 text-xs font-bold text-slate-200">
          ML estimate · {result.currency ?? 'USD'}
        </span>
      </div>

      <h2 className="mt-6 text-sm font-semibold uppercase tracking-widest text-slate-400">
        Estimated house price
      </h2>
      <p className="mt-1 font-display text-5xl font-extrabold tracking-tight tabular-nums sm:text-6xl">
        {formatPrice(animated, result.currency ?? 'USD')}
      </p>
      {perSqFt && (
        <p className="mt-2 text-sm text-slate-300">
          ≈ {formatPrice(perSqFt, result.currency ?? 'USD')} per sq ft of living area
        </p>
      )}

      <div className="mt-8">
        <div className="relative h-3 rounded-full bg-white/10">
          <div className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-aurora-violet via-cyan-400 to-emerald-400 transition-all duration-1000"
               style={{ width: `${pct}%` }} />
          <span className="absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-white bg-indigo-500 shadow-lg transition-all duration-1000"
                style={{ left: `${pct}%` }} aria-hidden />
        </div>
        <div className="mt-2 flex justify-between text-xs font-semibold text-slate-400">
          <span>$35k · entry</span><span>Typical market range</span><span>$755k · premium</span>
        </div>
      </div>

      <div className="glass mt-8 rounded-3xl p-5">
        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">
          Submitted house information
        </h3>
        <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
          {Object.entries(LABELS).map(([key, label]) => (
            <div key={key}>
              <dt className="text-xs font-medium text-slate-400">{label}</dt>
              <dd className="mt-0.5 font-display font-bold">{Number(submitted[key]).toLocaleString()}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-4">
        <button type="button" onClick={onReset}
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-bold text-navy-900 transition hover:bg-indigo-100 focus:outline-none focus-visible:ring-4 focus-visible:ring-white/50">
          <RotateCcw size={18} aria-hidden /> Predict Another House
        </button>
        <p className="flex max-w-md items-start gap-2 text-xs leading-relaxed text-slate-400">
          <Info size={15} className="mt-0.5 shrink-0" aria-hidden />
          This is a Machine Learning estimate based on seven features, not a
          guaranteed market price or professional appraisal.
        </p>
      </div>
    </section>
  );
}
