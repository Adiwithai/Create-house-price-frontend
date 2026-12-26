import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar.jsx';
import Hero from '../components/Hero.jsx';
import PredictionForm from '../components/PredictionForm.jsx';
import ResultCard from '../components/ResultCard.jsx';
import History from '../components/History.jsx';
import About from '../components/About.jsx';
import Monitoring from '../components/Monitoring.jsx';
import Footer from '../components/Footer.jsx';
import { predictHousePrice, ApiError } from '../services/api.js';

const HISTORY_KEY = 'house-price-history';
function loadHistory() {
  try {
    const parsed = JSON.parse(localStorage.getItem(HISTORY_KEY) ?? '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch { return []; }
}

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [submitted, setSubmitted] = useState(null);
  const [serverError, setServerError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [history, setHistory] = useState(loadHistory);
  const resultRef = useRef(null);
  const formRef = useRef(null);

  useEffect(() => {
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(history)); } catch { /* blocked */ }
  }, [history]);

  async function handlePredict(payload) {
    setLoading(true);
    setServerError('');
    setFieldErrors({});
    try {
      const data = await predictHousePrice(payload);
      setResult(data);
      setSubmitted(payload);
      setHistory((prev) => [{
        id: `${Date.now()}`, price: data.predicted_price,
        features: payload, at: new Date().toISOString(),
      }, ...prev].slice(0, 24));
      requestAnimationFrame(() =>
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }),
      );
    } catch (error) {
      setResult(null);
      if (error instanceof ApiError) {
        setServerError(error.message);
        setFieldErrors(error.fieldErrors ?? {});
      } else {
        setServerError('Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  }

  function handleReset() {
    setResult(null);
    setSubmitted(null);
    setServerError('');
    setFieldErrors({});
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <section id="predict" className="scroll-mt-24 py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7 }} className="mx-auto max-w-2xl text-center">
              <p className="eyebrow">
                The valuation studio</p>
              <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                Configure. Preview. <em className="text-brass-600">Value.</em>
              </h2>
              <p className="mt-4 text-forest-800/70">
                Watch the property take shape as you adjust each detail, then let the model — trained on 1,458 real sales — price it.
              </p>
            </motion.div>
            <div ref={formRef} className="mx-auto mt-12 grid max-w-4xl scroll-mt-28 gap-6">
              <PredictionForm
                onPredict={handlePredict}
                loading={loading}
                serverError={serverError}
                fieldErrors={fieldErrors}
              />
              {result && submitted && (
                <div ref={resultRef} className="scroll-mt-28">
                  <ResultCard result={result} submitted={submitted} onReset={handleReset} />
                </div>
              )}
            </div>
          </div>
        </section>
        <History entries={history} onClear={() => setHistory([])} />
        <Monitoring history={history} />
        <About />
      </main>
      <Footer />
    </div>
  );
}
