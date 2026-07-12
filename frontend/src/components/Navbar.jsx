import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Navbar() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-surface-dark/80 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-400 flex items-center justify-center text-white text-xs font-bold shadow-lg shadow-primary-500/20">
            IM
          </div>
          <span className="font-semibold text-gray-100 tracking-tight group-hover:text-white transition-colors">
            InvestorMind
          </span>
        </Link>

        <div className="flex items-center gap-3">
          {!isHome && (
            <Link to="/" className="btn-ghost text-sm">
              New Research
            </Link>
          )}
          <motion.a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="text-gray-500 hover:text-gray-300 transition-colors text-sm hidden sm:block"
            whileHover={{ scale: 1.02 }}
          >
            Docs
          </motion.a>
        </div>
      </div>
    </nav>
  );
}
