import { ArrowRight, BrainCircuit, ShieldCheck, Zap } from 'lucide-react';
import HouseIllustration from '../assets/HouseIllustration.jsx';


const HIGHLIGHTS = [
  { icon: Zap, title: 'Instant estimate', text: 'A price in seconds, straight from the trained model.' },
  { icon: BrainCircuit, title: 'Real Machine Learning', text: 'Trained on 1,458 houses with 5-fold cross-validation.' },
  { icon: ShieldCheck, title: 'Validated inputs', text: 'Every field is checked before it reaches the API.' },
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-indigo-50 via-white to-slate-50">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide text-indigo-700">
            <BrainCircuit size={14} aria-hidden /> Machine Learning powered
          </span>
          <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Predict Your House Value with{' '}
            <span className="bg-gradient-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent">AI</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">
            Get an estimated house price instantly using Machine Learning.
            Enter seven key features of a house and our trained model returns
            a data-driven estimate in US dollars.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#predict"
               className="inline-flex items-center gap-2 rounded-2xl bg-indigo-600 px-6 py-3.5 font-bold text-white shadow-soft transition hover:bg-indigo-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-300">
              Predict House Price <ArrowRight size={18} aria-hidden />
            </a>
            <a href="#about" className="font-bold text-indigo-700 hover:text-indigo-900">
              How it works →
            </a>
          </div>
          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 text-center sm:text-left">
            <div><dt className="text-2xl font-extrabold">7</dt><dd className="text-xs font-semibold text-slate-500">input features</dd></div>
            <div><dt className="text-2xl font-extrabold">1,458</dt><dd className="text-xs font-semibold text-slate-500">houses trained on</dd></div>
            <div><dt className="text-2xl font-extrabold">0.87</dt><dd className="text-xs font-semibold text-slate-500">CV R² score</dd></div>
          </dl>
        </div>

        <div className="relative animate-fade-up">
          <div className="overflow-hidden rounded-3xl shadow-soft ring-1 ring-slate-200">
            <HouseIllustration />
          </div>
          <div className="absolute -bottom-5 left-5 animate-float rounded-2xl bg-white px-5 py-4 shadow-card ring-1 ring-slate-100">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Model</p>
            <p className="font-extrabold">Linear Regression · log target</p>
            <p className="text-sm text-slate-500">5-fold CV RMSLE 0.156</p>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-5 px-4 pb-16 sm:grid-cols-3 sm:px-6 lg:px-8">
        {HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
          <article key={title} className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-slate-100">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-700">
              <Icon size={20} aria-hidden />
            </span>
            <h2 className="mt-4 font-extrabold">{title}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
