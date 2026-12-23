import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { History as HistoryIcon, Trash2, Trophy } from 'lucide-react';
import { formatPrice } from './ResultCard.jsx';

export default function History({ entries, onClear }) {
  const [selected, setSelected] = useState([]);
  const toggle = (id) => setSelected((prev) =>
    prev.includes(id) ? prev.filter((x) => x !== id) : [...prev.slice(-2), id]);
  const compared = useMemo(
    () => entries.filter((e) => selected.includes(e.id)), [entries, selected]);
  const best = compared.length > 1
    ? compared.reduce((a, b) => (a.price > b.price ? a : b)) : null;
  const maxPrice = Math.max(...entries.map((e) => e.price), 1);

  return (
    <section id="history" className="scroll-mt-24 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Your valuations</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Prediction history &amp; comparison
            </h2>
            <p className="mt-2 max-w-xl text-sm text-forest-800/70">
              Stored only in this browser. Tick up to three properties to compare them side by side.
            </p>
          </div>
          {entries.length > 0 && (
            <button type="button" onClick={() => { onClear(); setSelected([]); }}
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-red-700 ring-1 ring-red-200 transition hover:bg-red-50">
              <Trash2 size={16} aria-hidden /> Clear history
            </button>
          )}
        </div>

        {entries.length === 0 ? (
          <div className="mt-10 rounded-[2rem] border-2 border-dashed border-forest-900/15 bg-white/60 p-12 text-center">
            <HistoryIcon size={36} className="mx-auto text-brass-500" aria-hidden />
            <p className="mt-4 font-display text-xl font-semibold">No valuations yet</p>
            <p className="mx-auto mt-1 max-w-sm text-sm text-forest-800/65">
              Run your first prediction above and it will appear here for comparison.
            </p>
          </div>
        ) : (
          <>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence>
                {entries.map((entry) => (
                  <motion.li key={entry.id} layout initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }}
                    className={`rounded-3xl bg-white p-5 shadow-card ring-1 transition ${
                      selected.includes(entry.id) ? 'ring-2 ring-brass-500' : 'ring-forest-900/10'}`}>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-display text-2xl font-semibold tabular-nums">{formatPrice(entry.price)}</p>
                        <p className="mt-0.5 text-xs font-semibold text-forest-800/55">
                          {new Date(entry.at).toLocaleString()} · {formatPrice(entry.price / entry.features.GrLivArea)} / sq ft
                        </p>
                      </div>
                      <label className="flex cursor-pointer items-center gap-1.5 text-xs font-bold text-forest-800/70">
                        <input type="checkbox" checked={selected.includes(entry.id)}
                               onChange={() => toggle(entry.id)}
                               className="h-4 w-4 accent-[#a37f2c]" />
                        Compare
                      </label>
                    </div>
                    <div className="mt-4 h-2 overflow-hidden rounded-full bg-sand">
                      <motion.div className="h-full rounded-full bg-gradient-to-r from-brass-400 to-forest-600"
                        initial={{ width: 0 }} animate={{ width: `${(entry.price / maxPrice) * 100}%` }}
                        transition={{ duration: 0.8 }} />
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-forest-800/65">
                      Quality {entry.features.OverallQual}/10 · {entry.features.GrLivArea.toLocaleString()} sq ft ·{' '}
                      {entry.features.TotRmsAbvGrd} rooms · {entry.features.FullBath} bath ·{' '}
                      {entry.features.GarageCars}-car garage · {entry.features.TotalBsmtSF.toLocaleString()} sq ft basement ·{' '}
                      built {entry.features.YearBuilt}
                    </p>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>

            {compared.length > 1 && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                className="forest-glow mt-8 overflow-x-auto rounded-[2rem] p-6 text-ivory shadow-soft sm:p-8">
                <h3 className="font-display text-xl font-semibold">Side-by-side comparison</h3>
                <table className="mt-5 w-full min-w-[520px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-ivory/20 text-ivory/60">
                      <th className="py-2 pr-4 font-semibold">Property</th>
                      <th className="py-2 pr-4 font-semibold">Estimate</th>
                      <th className="py-2 pr-4 font-semibold">$/sq ft</th>
                      <th className="py-2 pr-4 font-semibold">Quality</th>
                      <th className="py-2 pr-4 font-semibold">Area</th>
                      <th className="py-2 font-semibold">Built</th>
                    </tr>
                  </thead>
                  <tbody>
                    {compared.map((entry) => (
                      <tr key={entry.id} className="border-b border-ivory/10 last:border-0">
                        <td className="py-3 pr-4 font-semibold">
                          {new Date(entry.at).toLocaleDateString()}
                          {best?.id === entry.id && (
                            <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-brass-400/25 px-2 py-0.5 text-[11px] font-bold text-brass-300">
                              <Trophy size={11} aria-hidden /> Highest
                            </span>
                          )}
                        </td>
                        <td className="py-3 pr-4 font-display text-base font-semibold">{formatPrice(entry.price)}</td>
                        <td className="py-3 pr-4">{formatPrice(entry.price / entry.features.GrLivArea)}</td>
                        <td className="py-3 pr-4">{entry.features.OverallQual}/10</td>
                        <td className="py-3 pr-4">{entry.features.GrLivArea.toLocaleString()} sq ft</td>
                        <td className="py-3">{entry.features.YearBuilt}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </motion.div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
