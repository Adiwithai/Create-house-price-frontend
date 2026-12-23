import { useState } from 'react';
import {
  AlertCircle, Bath, CalendarDays, Car, LayoutGrid, Loader2,
  Minus, Plus, Ruler, Sparkles, Star, Warehouse,
} from 'lucide-react';

export const DEFAULT_VALUES = {
  OverallQual: '7', GrLivArea: '2000', GarageCars: '2', TotalBsmtSF: '1000',
  FullBath: '2', TotRmsAbvGrd: '7', YearBuilt: '2005',
};

const RANGES = {
  OverallQual: [1, 10], GrLivArea: [1, 10000], GarageCars: [0, 4],
  TotalBsmtSF: [0, 10000], FullBath: [0, 4], TotRmsAbvGrd: [1, 20],
  YearBuilt: [1800, 2030],
};

export function validate(values) {
  const errors = {};
  for (const [name, [min, max]] of Object.entries(RANGES)) {
    const raw = String(values[name] ?? '').trim();
    if (raw === '') { errors[name] = 'This field is required.'; continue; }
    const value = Number(raw);
    if (!Number.isInteger(value)) errors[name] = 'Enter a whole number.';
    else if (value < min || value > max) {
      errors[name] = `Must be between ${min.toLocaleString()} and ${max.toLocaleString()}.`;
    }
  }
  return errors;
}

function fillPercent(value, min, max) {
  const pct = ((Number(value) - min) / (max - min)) * 100;
  return `${Math.min(100, Math.max(0, pct))}%`;
}

function SliderField({ name, label, icon: Icon, help, min, max, step = 1, unit = '',
                       values, onChange, error, format }) {
  const value = values[name];
  return (
    <div className="rounded-3xl bg-slate-50 p-5 ring-1 ring-slate-100 transition hover:ring-indigo-200">
      <div className="flex items-start justify-between gap-3">
        <label htmlFor={name} className="flex items-center gap-2 text-sm font-bold">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
            <Icon size={16} aria-hidden />
          </span>
          {label}
        </label>
        <div className="flex items-baseline gap-1">
          <input id={name} name={name} type="number" inputMode="numeric"
                 min={min} max={max} step={step} value={value} onChange={onChange}
                 aria-invalid={Boolean(error)} aria-describedby={`${name}-help`}
                 className="w-20 rounded-xl border border-slate-200 bg-white px-2 py-1.5 text-right font-display font-bold outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100" />
          {unit && <span className="text-xs font-semibold text-slate-500">{unit}</span>}
        </div>
      </div>
      <input type="range" min={min} max={max} step={step} value={Number(value) || min}
             onChange={onChange} name={name} aria-label={`${label} slider`}
             style={{ '--fill': fillPercent(value, min, max) }}
             className="mt-4 w-full" />
      <div className="mt-1.5 flex justify-between text-[11px] font-semibold text-slate-400">
        <span>{format ? format(min) : min.toLocaleString()}</span>
        <span>{format ? format(max) : max.toLocaleString()}</span>
      </div>
      {error
        ? <p role="alert" className="mt-1 text-sm font-semibold text-red-600">{error}</p>
        : <p id={`${name}-help`} className="mt-1 text-xs text-slate-500">{help}</p>}
    </div>
  );
}

function StepperField({ name, label, icon: Icon, help, min, max, values, setValue, error }) {
  const value = Number(values[name]) || 0;
  const btn = 'flex h-10 w-10 items-center justify-center rounded-full bg-white text-indigo-600 shadow-sm ring-1 ring-slate-200 transition hover:bg-indigo-600 hover:text-white disabled:opacity-35 disabled:hover:bg-white disabled:hover:text-indigo-600';
  return (
    <div className="rounded-3xl bg-slate-50 p-5 ring-1 ring-slate-100 transition hover:ring-indigo-200">
      <span className="flex items-center gap-2 text-sm font-bold" id={`${name}-label`}>
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
          <Icon size={16} aria-hidden />
        </span>
        {label}
      </span>
      <div className="mt-4 flex items-center justify-between" role="group" aria-labelledby={`${name}-label`}>
        <button type="button" className={btn} disabled={value <= min}
                aria-label={`Decrease ${label}`} onClick={() => setValue(name, value - 1)}>
          <Minus size={16} aria-hidden />
        </button>
        <span className="font-display text-3xl font-extrabold tabular-nums" aria-live="polite">{value}</span>
        <button type="button" className={btn} disabled={value >= max}
                aria-label={`Increase ${label}`} onClick={() => setValue(name, value + 1)}>
          <Plus size={16} aria-hidden />
        </button>
      </div>
      <div className="mt-3 flex justify-center gap-1.5" aria-hidden>
        {Array.from({ length: max - min + 1 }, (_, i) => (
          <span key={i} className={`h-1.5 rounded-full transition-all ${
            min + i <= value ? 'w-5 bg-indigo-500' : 'w-2.5 bg-slate-200'}`} />
        ))}
      </div>
      {error
        ? <p role="alert" className="mt-2 text-center text-sm font-semibold text-red-600">{error}</p>
        : <p className="mt-2 text-center text-xs text-slate-500">{help}</p>}
    </div>
  );
}

export default function PredictionForm({ onPredict, loading, serverError, fieldErrors }) {
  const [values, setValues] = useState(DEFAULT_VALUES);
  const [errors, setErrors] = useState({});
  const merged = { ...errors, ...fieldErrors };

  const setValue = (name, value) => {
    setValues((prev) => ({ ...prev, [name]: String(value) }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };
  const handleChange = (event) => setValue(event.target.name, event.target.value);

  function handleSubmit(event) {
    event.preventDefault();
    const validation = validate(values);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;
    onPredict(Object.fromEntries(
      Object.keys(RANGES).map((name) => [name, Number(values[name])]),
    ));
  }

  return (
    <form onSubmit={handleSubmit} noValidate
          className="rounded-[2rem] bg-white p-6 shadow-soft ring-1 ring-slate-100 sm:p-9">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">Describe the house</h2>
          <p className="mt-1 text-sm text-slate-500">
            Drag the sliders or type exact values. Example values are pre-filled.
          </p>
        </div>
        <span className="rounded-full bg-indigo-50 px-3.5 py-1.5 text-xs font-bold text-indigo-700">
          7 features · instant result
        </span>
      </div>

      {serverError && (
        <div role="alert" className="mt-6 flex gap-3 rounded-2xl bg-red-50 p-4 text-sm font-semibold text-red-700 ring-1 ring-red-100">
          <AlertCircle size={20} className="shrink-0" aria-hidden />
          <span>{serverError}</span>
        </div>
      )}

      <div className="mt-7 grid gap-4 sm:grid-cols-2">
        <SliderField name="OverallQual" label="Overall Quality" icon={Star}
          help="Material & finish quality — 1 poor, 10 excellent"
          min={1} max={10} values={values} onChange={handleChange} error={merged.OverallQual} />
        <SliderField name="GrLivArea" label="Living Area" icon={Ruler} unit="sq ft"
          help="Above-ground living area"
          min={300} max={5000} step={50} values={values} onChange={handleChange} error={merged.GrLivArea} />
        <StepperField name="GarageCars" label="Garage Capacity" icon={Car}
          help="Cars that fit in the garage"
          min={0} max={4} values={values} setValue={setValue} error={merged.GarageCars} />
        <StepperField name="FullBath" label="Full Bathrooms" icon={Bath}
          help="Full bathrooms above ground"
          min={0} max={4} values={values} setValue={setValue} error={merged.FullBath} />
        <SliderField name="TotalBsmtSF" label="Basement Area" icon={Warehouse} unit="sq ft"
          help="Total basement area (0 if none)"
          min={0} max={3000} step={50} values={values} onChange={handleChange} error={merged.TotalBsmtSF} />
        <StepperField name="TotRmsAbvGrd" label="Total Rooms" icon={LayoutGrid}
          help="Rooms above ground, excl. bathrooms"
          min={1} max={14} values={values} setValue={setValue} error={merged.TotRmsAbvGrd} />
        <div className="sm:col-span-2">
          <SliderField name="YearBuilt" label="Year Built" icon={CalendarDays}
            help="Year the house was originally built"
            min={1900} max={2025} values={values} onChange={handleChange} error={merged.YearBuilt} />
        </div>
      </div>

      <button type="submit" disabled={loading}
              className="group mt-8 flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-aurora-violet via-indigo-600 to-blue-600 px-6 py-4.5 py-4 text-base font-bold text-white shadow-xl shadow-indigo-600/30 transition hover:shadow-indigo-500/50 focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-300 disabled:cursor-not-allowed disabled:opacity-80">
        {loading ? (
          <><Loader2 size={20} className="animate-spin" aria-hidden /> Analysing with AI model…</>
        ) : (
          <><Sparkles size={20} aria-hidden /> Predict Price</>
        )}
      </button>
      {loading && <div className="shimmer mt-4 h-2 rounded-full" aria-hidden />}
      <p className="mt-3.5 text-center text-xs text-slate-500">
        Live prediction from the FastAPI + Machine Learning backend — never a fake value.
      </p>
    </form>
  );
}
