import { useState } from 'react';
import {
  AlertCircle, Bath, CalendarDays, Car, LayoutGrid, Loader2,
  Ruler, Sparkles, Star, Warehouse,
} from 'lucide-react';

export const DEFAULT_VALUES = {
  OverallQual: '7',
  GrLivArea: '2000',
  GarageCars: '2',
  TotalBsmtSF: '1000',
  FullBath: '2',
  TotRmsAbvGrd: '7',
  YearBuilt: '2005',
};

const FIELDS = [
  { name: 'OverallQual', label: 'Overall Quality', icon: Star, type: 'select',
    options: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    help: 'Material & finish quality, 1 (poor) to 10 (excellent)' },
  { name: 'GrLivArea', label: 'Living Area (sq ft)', icon: Ruler, type: 'number',
    min: 1, max: 10000, placeholder: 'e.g. 2000',
    help: 'Above-ground living area in square feet' },
  { name: 'GarageCars', label: 'Garage Capacity (cars)', icon: Car, type: 'select',
    options: [0, 1, 2, 3, 4], help: 'How many cars fit in the garage' },
  { name: 'TotalBsmtSF', label: 'Total Basement Area (sq ft)', icon: Warehouse, type: 'number',
    min: 0, max: 10000, placeholder: 'e.g. 1000',
    help: 'Total basement area in square feet (0 if none)' },
  { name: 'FullBath', label: 'Full Bathrooms', icon: Bath, type: 'select',
    options: [0, 1, 2, 3, 4], help: 'Full bathrooms above ground' },
  { name: 'TotRmsAbvGrd', label: 'Total Rooms', icon: LayoutGrid, type: 'number',
    min: 1, max: 20, placeholder: 'e.g. 7',
    help: 'Rooms above ground, excluding bathrooms' },
  { name: 'YearBuilt', label: 'Year Built', icon: CalendarDays, type: 'number',
    min: 1800, max: 2030, placeholder: 'e.g. 2005',
    help: 'Year the house was originally built' },
];

export function validate(values) {
  const errors = {};
  for (const field of FIELDS) {
    const raw = String(values[field.name] ?? '').trim();
    if (raw === '') {
      errors[field.name] = `${field.label} is required.`;
      continue;
    }
    const value = Number(raw);
    if (!Number.isInteger(value)) {
      errors[field.name] = `${field.label} must be a whole number.`;
    } else if (field.type === 'select' && !field.options.includes(value)) {
      errors[field.name] = `Choose a value between ${field.options[0]} and ${field.options.at(-1)}.`;
    } else if (field.type === 'number' && (value < field.min || value > field.max)) {
      errors[field.name] = `${field.label} must be between ${field.min.toLocaleString()} and ${field.max.toLocaleString()}.`;
    }
  }
  return errors;
}

const inputClasses = (hasError) =>
  `w-full rounded-2xl border bg-white px-4 py-3 pl-11 font-semibold text-navy-900 shadow-sm outline-none transition focus:ring-4 ${
    hasError
      ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
      : 'border-slate-200 focus:border-indigo-500 focus:ring-indigo-100'
  }`;

export default function PredictionForm({ onPredict, loading, serverError, fieldErrors }) {
  const [values, setValues] = useState(DEFAULT_VALUES);
  const [errors, setErrors] = useState({});

  const mergedErrors = { ...errors, ...fieldErrors };

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    const payload = Object.fromEntries(
      FIELDS.map((field) => [field.name, Number(values[field.name])]),
    );
    onPredict(payload);
  }

  return (
    <form onSubmit={handleSubmit} noValidate
          className="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-slate-100 sm:p-8">
      <h2 className="text-2xl font-extrabold tracking-tight">House Details</h2>
      <p className="mt-1 text-sm text-slate-500">
        Fill in the seven features below. Example values are pre-filled — change them to match your house.
      </p>

      {serverError && (
        <div role="alert" className="mt-5 flex gap-3 rounded-2xl bg-red-50 p-4 text-sm font-semibold text-red-700 ring-1 ring-red-100">
          <AlertCircle size={20} className="shrink-0" aria-hidden />
          <span>{serverError}</span>
        </div>
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {FIELDS.map((field) => {
          const Icon = field.icon;
          const error = mergedErrors[field.name];
          const errorId = `${field.name}-error`;
          const helpId = `${field.name}-help`;
          return (
            <div key={field.name} className={field.name === 'YearBuilt' ? 'sm:col-span-2 lg:col-span-1' : ''}>
              <label htmlFor={field.name} className="mb-1.5 block text-sm font-bold">
                {field.label}
              </label>
              <div className="relative">
                <Icon size={18} aria-hidden
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-indigo-500" />
                {field.type === 'select' ? (
                  <select id={field.name} name={field.name} value={values[field.name]}
                          onChange={handleChange} aria-invalid={Boolean(error)}
                          aria-describedby={error ? errorId : helpId}
                          className={inputClasses(error)}>
                    {field.options.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                ) : (
                  <input id={field.name} name={field.name} type="number" inputMode="numeric"
                         min={field.min} max={field.max} step="1"
                         placeholder={field.placeholder} value={values[field.name]}
                         onChange={handleChange} aria-invalid={Boolean(error)}
                         aria-describedby={error ? errorId : helpId}
                         className={inputClasses(error)} />
                )}
              </div>
              {error ? (
                <p id={errorId} role="alert" className="mt-1.5 text-sm font-semibold text-red-600">{error}</p>
              ) : (
                <p id={helpId} className="mt-1.5 text-xs text-slate-500">{field.help}</p>
              )}
            </div>
          );
        })}
      </div>

      <button type="submit" disabled={loading}
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-6 py-4 text-base font-bold text-white shadow-soft transition hover:bg-indigo-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-300 disabled:cursor-not-allowed disabled:opacity-70">
        {loading ? (
          <>
            <Loader2 size={20} className="animate-spin" aria-hidden />
            Predicting… contacting AI model
          </>
        ) : (
          <>
            <Sparkles size={20} aria-hidden /> Predict Price
          </>
        )}
      </button>
      <p className="mt-3 text-center text-xs text-slate-500">
        Prediction comes from the live FastAPI + Machine Learning backend. No fake values.
      </p>
    </form>
  );
}
