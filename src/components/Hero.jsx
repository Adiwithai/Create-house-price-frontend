import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, ShieldCheck } from 'lucide-react';
import HousePreview from '../assets/HousePreview.jsx';

// Matches the verified example payload (quality 7, 2,000 sq ft, 2 garage cars,
// 1,000 sq ft basement, 2 full baths, 7 rooms, built 2005 -> $229,789.97),
// so the hero "Example estimate" is a real backend result for the specs shown.
const DEMO = { OverallQual: 7, GrLivArea: 2000, GarageCars: 2, TotRmsAbvGrd: 7 };

function AnimatedStat({ value, suffix = '', decimals = 0, label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (reduce) { setDisplay(value); return; }
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / 1400);
      setDisplay(value * (1 - Math.pow(1 - t, 3)));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, reduce]);
  return (
    <div ref={ref}>
      <dt className="font-display text-3xl font-semibold tabular-nums text-forest-900 sm:text-4xl">
        {display.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}{suffix}
      </dt>
      <dd className="mt-1 text-xs font-semibold uppercase tracking-wider text-forest-800/55">{label}</dd>
    </div>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] } }),
};

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yArt = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, -40]);

  return (
    <section id="home" ref={ref} className="paper relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-32 sm:px-6 lg:px-8 lg:pb-24 lg:pt-40">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div style={{ y: yText }}>
            <motion.p custom={0} variants={fadeUp} initial="hidden" animate="show" className="eyebrow">
              AI property valuation · Ames, Iowa data
            </motion.p>
            <motion.h1 custom={1} variants={fadeUp} initial="hidden" animate="show"
              className="mt-5 font-display text-5xl font-semibold leading-[1.02] tracking-tight text-forest-900 sm:text-6xl lg:text-7xl">
              What is a home <em className="text-brass-600">truly</em> worth?
            </motion.h1>
            <motion.p custom={2} variants={fadeUp} initial="hidden" animate="show"
              className="mt-6 max-w-xl text-lg leading-relaxed text-forest-800/75">
              An estate-grade valuation instrument, powered by Machine Learning.
              Describe a property in seven details and receive a data-driven
              estimate — transparent, instant, and honest about its limits.
            </motion.p>
            <motion.div custom={3} variants={fadeUp} initial="hidden" animate="show"
              className="mt-9 flex flex-wrap items-center gap-4">
              <motion.a href="#predict" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                className="group inline-flex items-center gap-2 rounded-full bg-forest-800 px-7 py-4 font-bold text-ivory shadow-soft transition hover:bg-forest-700">
                Begin valuation
                <ArrowRight size={18} className="text-brass-300 transition group-hover:translate-x-1" aria-hidden />
              </motion.a>
              <a href="#how" className="inline-flex items-center gap-2 rounded-full px-6 py-4 font-bold text-forest-900 ring-1 ring-forest-900/20 transition hover:bg-white">
                <ShieldCheck size={18} className="text-brass-600" aria-hidden /> How it works
              </a>
            </motion.div>
            <motion.dl custom={4} variants={fadeUp} initial="hidden" animate="show"
              className="mt-14 grid max-w-xl grid-cols-3 gap-6 border-t border-forest-900/10 pt-8">
              <AnimatedStat value={1458} label="Sales learned from" />
              <AnimatedStat value={0.87} decimals={2} label="Cross-validated R²" />
              <AnimatedStat value={19.8} prefix="" suffix="k" label="Avg. error, USD" />
            </motion.dl>
          </motion.div>

          <motion.div style={{ y: yArt }} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }} className="relative">
            <div className="overflow-hidden rounded-[2rem] bg-white shadow-soft ring-1 ring-forest-900/10">
              <div className="flex items-center justify-between border-b border-forest-900/10 px-6 py-4">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-forest-800/60">Property preview</p>
                <span className="rounded-full bg-brass-300/40 px-3 py-1 text-xs font-bold text-brass-600">Live</span>
              </div>
              <div className="bg-gradient-to-b from-[#fdfaf3] to-sand/60 px-4 pt-4">
                <HousePreview values={DEMO} />
              </div>
              <div className="grid grid-cols-3 divide-x divide-forest-900/10 border-t border-forest-900/10 text-center">
                {[['Quality', '7 / 10'], ['Living area', '2,000 sq ft'], ['Rooms', '7']].map(([k, v]) => (
                  <div key={k} className="px-2 py-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-forest-800/50">{k}</p>
                    <p className="mt-0.5 font-display text-lg font-semibold">{v}</p>
                  </div>
                ))}
              </div>
            </div>
            <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -left-3 top-10 hidden rounded-2xl bg-forest-800 px-4 py-3 text-ivory shadow-soft sm:block">
              <p className="text-[11px] font-bold uppercase tracking-wider text-brass-300">Example estimate</p>
              <p className="font-display text-xl font-semibold">$229,789.97</p>
            </motion.div>
          </motion.div>
        </div>
        <motion.a href="#predict" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
          className="mx-auto mt-16 flex w-fit flex-col items-center gap-1 text-xs font-bold uppercase tracking-[0.2em] text-forest-800/50">
          Scroll
          <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
            <ArrowDown size={16} aria-hidden />
          </motion.span>
        </motion.a>
      </div>
    </section>
  );
}
