import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Bot, Gauge, RefreshCw, Server, Workflow } from 'lucide-react';
import { API_BASE_URL } from '../services/api.js';

// Real production metrics only — fetched live from the backend.
// Anything the backend does not expose is labelled "Unavailable".
export default function Monitoring({ history = [] }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true); setError('');
    const t0 = performance.now();
    try {
      const [healthRes, statusRes] = await Promise.all([
        fetch(`${API_BASE_URL}/health`),
        fetch(`${API_BASE_URL}/internal/status`),
      ]);
      const latency = Math.round(performance.now() - t0);
      const health = healthRes.ok ? await healthRes.json() : null;
      const status = statusRes.ok ? await statusRes.json() : null;
      setData({ health, status, latency, at: new Date() });
      if (!health) setError('Backend health endpoint did not respond successfully.');
    } catch {
      setError('Cannot reach the backend. It may be waking from sleep — try refresh in a few seconds.');
      setData(null);
    } finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  const last = history[0];
  const dispatch = data?.status?.last_dispatch ?? {};
  const cards = [
    { icon: Server, label: 'Backend health',
      value: data?.health ? (data.health.status === 'ok' ? 'Operational' : data.health.status) : 'Unavailable',
      sub: data?.health ? `Environment: ${data.health.environment}` : 'No response from /health' },
    { icon: Bot, label: 'Model readiness',
      value: data?.health ? (data.health.model_loaded ? 'Loaded' : 'Not loaded') : 'Unavailable',
      sub: data?.health ? `${data.health.model_type} · scikit-learn ${data.health.scikit_learn_version}` : '—' },
    { icon: Gauge, label: 'API latency (measured)',
      value: data ? `${data.latency} ms` : 'Unavailable',
      sub: 'Round trip from your browser, just now' },
    { icon: Workflow, label: 'Automation (n8n)',
      value: data?.status ? (data.status.n8n_webhook_url_configured ? 'Configured' : 'Not configured') : 'Unavailable',
      sub: data?.status?.n8n_webhook_host ?? 'Webhook host unavailable' },
  ];

  return (
    <section id="monitoring" className="scroll-mt-24 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Production monitoring</p>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              Live system <em className="text-brass-600">status.</em>
            </h2>
            <p className="mt-3 max-w-xl text-forest-800/70 dark:text-ivory/70">
              Real metrics fetched from the production backend — nothing estimated or invented.
            </p>
          </div>
          <button onClick={load} disabled={loading}
            className="inline-flex items-center gap-2 rounded-full bg-forest-800 px-5 py-2.5 text-sm font-bold text-ivory shadow-card transition hover:bg-forest-700 disabled:opacity-60">
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} aria-hidden />
            {loading ? 'Checking…' : 'Refresh status'}
          </button>
        </div>

        {error && (
          <div role="alert" className="mt-8 rounded-2xl border border-red-300 bg-red-50 px-5 py-4 text-sm font-semibold text-red-800 dark:border-red-500/40 dark:bg-red-500/10 dark:text-red-200">
            {error}
          </div>
        )}

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ icon: Icon, label, value, sub }, i) => (
            <motion.article key={label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.55, delay: i * 0.08 }}
              className="rounded-3xl bg-white/70 p-6 shadow-card ring-1 ring-forest-900/10 backdrop-blur dark:bg-white/5 dark:ring-white/10">
              <Icon className="text-brass-600" size={22} aria-hidden />
              <p className="mt-4 text-[11px] font-bold uppercase tracking-wider text-forest-800/50 dark:text-ivory/50">{label}</p>
              <p className="mt-1 font-display text-2xl font-semibold">{loading && !data ? 'Checking…' : value}</p>
              <p className="mt-1 text-sm text-forest-800/60 dark:text-ivory/60">{sub}</p>
            </motion.article>
          ))}
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          <article className="rounded-3xl bg-white/70 p-6 shadow-card ring-1 ring-forest-900/10 dark:bg-white/5 dark:ring-white/10">
            <h3 className="flex items-center gap-2 font-display text-xl font-semibold">
              <Activity size={18} className="text-brass-600" aria-hidden /> Automation dispatch
            </h3>
            {Object.keys(dispatch).length === 0 ? (
              <p className="mt-3 text-sm text-forest-800/60 dark:text-ivory/60">
                No dispatch recorded since the backend last restarted — make a prediction to generate one.
              </p>
            ) : (
              <ul className="mt-3 space-y-2 text-sm">
                {Object.entries(dispatch).map(([target, info]) => (
                  <li key={target} className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs">{target}</span>
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${info.http_status < 300 ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300' : 'bg-red-100 text-red-800 dark:bg-red-500/15 dark:text-red-300'}`}>
                      {info.http_status ? `HTTP ${info.http_status}` : info.error}
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-4 text-xs text-forest-800/50 dark:text-ivory/50">
              Uptime percentage: unavailable (not tracked by the backend).
            </p>
          </article>

          <article className="rounded-3xl bg-white/70 p-6 shadow-card ring-1 ring-forest-900/10 dark:bg-white/5 dark:ring-white/10">
            <h3 className="font-display text-xl font-semibold">Your recent activity</h3>
            {last ? (
              <div className="mt-3 text-sm">
                <p>Last prediction: <strong className="font-display text-lg">
                  ${Number(last.price).toLocaleString('en-US', { maximumFractionDigits: 2 })}</strong></p>
                <p className="mt-1 text-forest-800/60 dark:text-ivory/60">
                  {new Date(last.at).toLocaleString()} · {history.length} prediction{history.length === 1 ? '' : 's'} stored in this browser
                </p>
              </div>
            ) : (
              <p className="mt-3 text-sm text-forest-800/60 dark:text-ivory/60">
                No predictions yet in this browser — run a valuation above and it will appear here.
              </p>
            )}
            {data?.at && <p className="mt-4 text-xs text-forest-800/50 dark:text-ivory/50">
              Status checked {data.at.toLocaleTimeString()} · Backend: {API_BASE_URL}
            </p>}
          </article>
        </div>
      </div>
    </section>
  );
}
