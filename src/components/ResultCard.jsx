import { CheckCircle2, RotateCcw } from 'lucide-react';

const LABELS = {
  OverallQual: 'Overall Quality',
  GrLivArea: 'Living Area (sq ft)',
  GarageCars: 'Garage Capacity',
  TotalBsmtSF: 'Basement Area (sq ft)',
  FullBath: 'Full Bathrooms',
  TotRmsAbvGrd: 'Total Rooms',
  YearBuilt: 'Year Built',
};

export function formatPrice(price, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(price);
}

export default function ResultCard({ result, submitted, onReset }) {
  return (
    <section aria-live="polite"
             className="animate-fade-up overflow-hidden rounded-3xl bg-gradient-to-br from-navy-900 via-indigo-900 to-indigo-700 p-6 text-white shadow-soft sm:p-8">
      <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-emerald-300">
        <CheckCircle2 size={18} aria-hidden /> Prediction successful
      </p>
      <h2 className="mt-3 text-sm font-semibold text-indigo-200">Estimated House Price</h2>
      <p className="mt-1 text-4xl font-extrabold tracking-tight sm:text-5xl">
        {formatPrice(result.predicted_price, result.currency ?? 'USD')}
      </p>
      <p className="mt-2 text-sm text-indigo-200">
        Currency: {result.currency ?? 'USD'} · Estimate from the trained Machine Learning model
      </p>

      <div className="mt-6 rounded-2xl bg-white/10 p-5 ring-1 ring-white/15">
        <h3 className="text-sm font-bold uppercase tracking-wide text-indigo-200">
          Submitted house information
        </h3>
        <dl className="mt-3 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
          {Object.entries(LABELS).map(([key, label]) => (
            <div key={key}>
              <dt className="text-xs font-semibold text-indigo-300">{label}</dt>
              <dd className="font-bold">{Number(submitted[key]).toLocaleString()}</dd>
            </div>
          ))}
        </dl>
      </div>

      <button type="button" onClick={onReset}
              className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 font-bold text-indigo-800 transition hover:bg-indigo-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-white/50">
        <RotateCcw size={18} aria-hidden /> Predict Another House
      </button>
    </section>
  );
}
