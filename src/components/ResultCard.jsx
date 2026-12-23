import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Download, Info, RotateCcw, Scale } from 'lucide-react';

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

function useCountUp(target, duration = 1300) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      setValue(target * (1 - Math.pow(1 - t, 3)));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return value;
}

export default function ResultCard({ result, submitted, onReset }) {
  const price = result.predicted_price;
  const animated = useCountUp(price);
  const [copied, setCopied] = useState(false);
  const pct = Math.min(100, Math.max(2, ((price - 35000) / (755000 - 35000)) * 100));
  const perSqFt = submitted.GrLivArea > 0 ? price / submitted.GrLivArea : null;
  const age = new Date().getFullYear() - submitted.YearBuilt;

  const exportJson = () => {
    const payload = {
      estimated_price: price, currency: result.currency ?? 'USD',
      price_per_sq_ft: perSqFt ? Number(perSqFt.toFixed(2)) : null,
      features: submitted, generated_at: new Date().toISOString(),
      note: 'ML estimate from 7 features; not a professional appraisal.',
    };
    const url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url; a.download = 'house-price-prediction.json'; a.click();
    URL.revokeObjectURL(url);
  };

  const copySummary = async () => {
    const text = `Estimated house price: ${formatPrice(price, result.currency ?? 'USD')}` +
      (perSqFt ? ` (${formatPrice(perSqFt)} / sq ft)` : '') +
      ` — Quality ${submitted.OverallQual}/10, ${submitted.GrLivArea} sq ft, ` +
      `${submitted.TotRmsAbvGrd} rooms, ${submitted.FullBath} bath, ` +
      `${submitted.GarageCars}-car garage, built ${submitted.YearBuilt}. ML estimate, not an appraisal.`;
    try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* clipboard unavailable */ }
  };

  return (
    <motion.section aria-live="polite" initial={{ opacity: 0, y: 32, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="forest-glow overflow-hidden rounded-[2rem] p-6 text-ivory shadow-soft sm:p-9">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="eyebrow !text-brass-300">Valuation complete</p>
        <span className="glass-light rounded-full px-3.5 py-1.5 text-xs font-bold">
          Saved to history · {result.currency ?? 'USD'}
        </span>
      </div>

      <h2 className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-ivory/60">
        Estimated house price
      </h2>
      <p className="mt-1 font-display text-5xl font-semibold tracking-tight tabular-nums sm:text-6xl">
        {formatPrice(animated, result.currency ?? 'USD')}
      </p>
      <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-ivory/75">
        {perSqFt && <span>≈ <strong className="text-brass-300">{formatPrice(perSqFt)}</strong> per sq ft</span>}
        <span>Property age: <strong className="text-brass-300">{age} years</strong></span>
        <span>Quality: <strong className="text-brass-300">{submitted.OverallQual} / 10</strong></span>
      </div>

      <div className="mt-9">
        <div className="relative h-2.5 rounded-full bg-ivory/15">
          <motion.div className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-brass-400 to-emerald-300"
            initial={{ width: 0 }} animate={{ width: `${pct}%` }}
            transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }} />
          <motion.span className="absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-ivory bg-brass-500 shadow-lg"
            initial={{ left: '2%' }} animate={{ left: `${pct}%` }}
            transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }} aria-hidden />
        </div>
        <div className="mt-2 flex justify-between text-xs font-semibold text-ivory/55">
          <span>$35k · entry</span><span>Training-data price range</span><span>$755k · premium</span>
        </div>
      </div>

      <div className="glass-light mt-8 rounded-3xl p-5">
        <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-ivory/60">
          Submitted property details
        </h3>
        <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
          {Object.entries(LABELS).map(([key, label], i) => (
            <motion.div key={key} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.35 + i * 0.06 }}>
              <dt className="text-xs font-medium text-ivory/55">{label}</dt>
              <dd className="mt-0.5 font-display text-lg font-semibold">{Number(submitted[key]).toLocaleString()}</dd>
            </motion.div>
          ))}
        </dl>
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <motion.button type="button" onClick={onReset} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
          className="inline-flex items-center gap-2 rounded-full bg-ivory px-6 py-3.5 font-bold text-forest-900 transition hover:bg-brass-300">
          <RotateCcw size={18} aria-hidden /> Value another home
        </motion.button>
        <button type="button" onClick={exportJson}
          className="glass-light inline-flex items-center gap-2 rounded-full px-5 py-3.5 font-bold transition hover:bg-ivory/20">
          <Download size={17} aria-hidden /> Export
        </button>
        <button type="button" onClick={copySummary}
          className="glass-light inline-flex items-center gap-2 rounded-full px-5 py-3.5 font-bold transition hover:bg-ivory/20">
          {copied ? <Check size={17} aria-hidden /> : <Copy size={17} aria-hidden />}
          {copied ? 'Copied' : 'Copy summary'}
        </button>
        <a href="#history" className="glass-light inline-flex items-center gap-2 rounded-full px-5 py-3.5 font-bold transition hover:bg-ivory/20">
          <Scale size={17} aria-hidden /> Compare in history
        </a>
      </div>
      <p className="mt-5 flex max-w-xl items-start gap-2 text-xs leading-relaxed text-ivory/55">
        <Info size={15} className="mt-0.5 shrink-0" aria-hidden />
        A Machine Learning estimate from seven features — location, condition and
        market timing are not included. Not a guaranteed price or professional appraisal.
      </p>
    </motion.section>
  );
}
