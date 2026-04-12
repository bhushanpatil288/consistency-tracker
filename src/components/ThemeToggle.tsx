import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useSystemStore } from '../store/systemStore';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useSystemStore();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      className="relative w-10 h-10 rounded-xl bg-bg-secondary border border-border flex items-center justify-center
                 hover:bg-bg-tertiary transition-colors duration-200 cursor-pointer"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <motion.div
        key={theme}
        initial={{ scale: 0, rotate: -90, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        exit={{ scale: 0, rotate: 90, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        {isDark ? (
          <Sun size={18} className="text-accent-amber" />
        ) : (
          <Moon size={18} className="text-accent-purple" />
        )}
      </motion.div>
    </button>
  );
}
