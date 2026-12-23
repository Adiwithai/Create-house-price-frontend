import { Home, Mail } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer id="contact" className="forest-glow text-ivory/75">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <p className="flex items-center gap-2.5 font-display text-xl font-semibold text-ivory">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ivory/10 text-brass-300">
              <Home size={18} aria-hidden />
            </span>
            House Price Prediction
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed">
            Instant, Machine Learning-powered house price estimates from seven
            key features — built with React, FastAPI, and scikit-learn.
          </p>
        </div>
        <nav aria-label="Footer navigation">
          <h2 className="font-display font-semibold text-ivory">Navigate</h2>
          <ul className="mt-3 space-y-2 text-sm font-semibold">
            <li><a className="hover:text-brass-300" href="#home">Home</a></li>
            <li><a className="hover:text-brass-300" href="#predict">Predict Price</a></li>
            <li><a className="hover:text-brass-300" href="#about">About</a></li>
            <li><a className="hover:text-brass-300" href="#how">How it works</a></li>
            <li><a className="hover:text-brass-300" href="#contact">Contact</a></li>
          </ul>
        </nav>
        <div>
          <h2 className="font-display font-semibold text-ivory">Contact</h2>
          <p className="mt-3 flex items-center gap-2 text-sm">
            <Mail size={16} aria-hidden /> Built by the House Price Prediction team
          </p>
          <p className="mt-2 text-sm">
            Predictions are estimates only and not financial advice.
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-sm">
        © {year} House Price Prediction. All rights reserved.
      </div>
    </footer>
  );
}
