import { motion } from 'framer-motion';
import { BrainCircuit, Database, Info, MousePointerClick, Server, Sparkles } from 'lucide-react';

const STEPS = [
  { icon: MousePointerClick, step: '01', title: 'Describe the house',
    text: 'Seven features — quality, living area, garage, basement, bathrooms, rooms, and year built — entered with sliders and steppers.' },
  { icon: Server, step: '02', title: 'API validates & forwards',
    text: 'The React app sends the features as JSON to the FastAPI backend, which validates every value before prediction.' },
  { icon: BrainCircuit, step: '03', title: 'Model estimates the price',
    text: 'A scikit-learn model trained on 1,458 real sales returns an estimate in US dollars, typically in under a second.' },
];

const CARDS = [
  { icon: Database, title: 'Trained on real sales',
    text: 'The Kaggle House Prices dataset (Ames, Iowa) with 5-fold cross-validation: RMSLE 0.156, R² 0.87, average error about $19.8k.' },
  { icon: Sparkles, title: 'Why these seven features?',
    text: 'Overall quality and living area are the strongest price drivers in the data. The seven-feature contract keeps the API simple while capturing most of the signal.' },
  { icon: Info, title: 'Estimates, not guarantees',
    text: 'Location, condition, renovations, and market timing also matter. Always confirm with a professional appraisal before buying or selling.' },
];

export default function About() {
  return (
    <>
      <section id="how" className="scroll-mt-24 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="eyebrow">How it works</p>
          <h2 className="mt-2 max-w-2xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            From seven details to a price, in three steps
          </h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {STEPS.map(({ icon: Icon, step, title, text }) => (
              <motion.article key={step} initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-60px"}} transition={{duration:0.6}}
                       className="group relative overflow-hidden rounded-[2rem] bg-white p-7 shadow-card ring-1 ring-forest-900/10 transition hover:-translate-y-1 hover:shadow-soft">
                <span className="absolute -right-2 -top-4 font-display text-7xl font-extrabold text-sand transition group-hover:text-brass-300/50" aria-hidden>
                  {step}
                </span>
                <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-800 text-brass-300 shadow-card">
                  <Icon size={21} aria-hidden />
                </span>
                <h3 className="relative mt-5 font-display text-lg font-semibold">{title}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-forest-800/70">{text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-24 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="eyebrow">About the model</p>
          <h2 className="mt-2 max-w-2xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Data-driven house prices, explained simply
          </h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {CARDS.map(({ icon: Icon, title, text }) => (
              <motion.article key={title} initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-60px"}} transition={{duration:0.6}} className="rounded-[2rem] bg-ivory p-7 ring-1 ring-forest-900/10 transition hover:ring-brass-400">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brass-300/40 text-brass-600">
                  <Icon size={21} aria-hidden />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-forest-800/70">{text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
