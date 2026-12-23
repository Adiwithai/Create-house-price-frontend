import { useRef, useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import Hero from '../components/Hero.jsx';
import PredictionForm from '../components/PredictionForm.jsx';
import ResultCard from '../components/ResultCard.jsx';
import About from '../components/About.jsx';
import Footer from '../components/Footer.jsx';
import { predictHousePrice, ApiError } from '../services/api.js';

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [submitted, setSubmitted] = useState(null);
  const [serverError, setServerError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const resultRef = useRef(null);
  const formRef = useRef(null);

  async function handlePredict(payload) {
    setLoading(true);
    setServerError('');
    setFieldErrors({});
    try {
      const data = await predictHousePrice(payload);
      setResult(data);
      setSubmitted(payload);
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
        <section id="predict" className="scroll-mt-24 py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-bold uppercase tracking-wide text-indigo-600">
                Predict Price
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                What is your house worth?
              </h2>
              <p className="mt-3 text-slate-600">
                Enter the details below and the AI model will estimate the price instantly.
              </p>
            </div>
            <div ref={formRef} className="mx-auto mt-10 grid max-w-5xl scroll-mt-28 gap-6">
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
        <About />
      </main>
      <Footer />
    </div>
  );
}
