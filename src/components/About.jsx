import { BrainCircuit, Database, Info } from 'lucide-react';

const CARDS = [
  {
    icon: BrainCircuit,
    title: 'What this project does',
    text: 'House Price Prediction estimates a house sale price from seven key features — quality, living area, garage, basement, bathrooms, rooms, and year built — through a FastAPI backend serving a trained scikit-learn model.',
  },
  {
    icon: Database,
    title: 'How Machine Learning helps',
    text: 'The model learned price patterns from 1,458 real house sales (Kaggle House Prices dataset), validated with 5-fold cross-validation (RMSLE 0.156, R² 0.87). It captures how size, quality, and age combine to move prices.',
  },
  {
    icon: Info,
    title: 'Estimates, not guarantees',
    text: 'Predictions are statistical estimates, not guaranteed market prices. Location, condition, renovations, and market timing also matter — always confirm with a professional appraisal before buying or selling.',
  },
];

export default function About() {
  return (
    <section id="about" className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-bold uppercase tracking-wide text-indigo-600">About</p>
        <h2 className="mt-2 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
          Data-driven house prices, explained simply
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {CARDS.map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-3xl bg-slate-50 p-6 ring-1 ring-slate-100">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-700">
                <Icon size={20} aria-hidden />
              </span>
              <h3 className="mt-4 font-extrabold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
