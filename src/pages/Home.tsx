import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useSystemStore } from '../store/systemStore';
import ThemeToggle from '../components/ThemeToggle';

export default function Home() {
  const navigate = useNavigate();
  const isOnboarded = useSystemStore((s) => s.isOnboarded);

  useEffect(() => {
    if (isOnboarded) {
      navigate('/dashboard', { replace: true });
    }
  }, [isOnboarded, navigate]);

  if (isOnboarded) return null;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6">
      {/* Theme toggle */}
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      {/* Ambient background glow */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-accent-blue/2 blur-[120px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="relative text-center max-w-md flex flex-col  items-center justify-center"
      >
        {/* icon */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 200, damping: 20 }}
          className="w-16 h-16 mx-auto mb-8 rounded-2xl bg-bg-tertiary border border-border flex items-center justify-center"
        >
          <Sparkles size={28} className="text-accent-blue" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-3xl font-light text-text-primary mb-4 tracking-tight"
        >
          Identity Creation System
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="text-text-secondary text-sm leading-relaxed mb-2"
        >
          Build identity, not habits
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="text-text-muted text-xs leading-relaxed mb-5"
        >
          A calm system that supports you through different life phases.
          <br />
          No pressure. No streaks. Just presence.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => navigate('/setup')}
          className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-accent-blue/10 text-accent-blue hover:bg-accent-blue/20 transition-all duration-200 text-sm font-medium cursor-pointer"
        >
          <span className="relative z-10 text-sm font-medium tracking-wide">
            Create System
          </span>
          <div className="absolute inset-0 rounded-xl bg-accent-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ delay: 1.8, duration: 1 }}
          className="text-text-muted text-xs mt-6"
        >
          "We are what we repeatedly do. Excellence, then, is not an act, but a system."
        </motion.p>
      </motion.div>
    </div>
  );
}
