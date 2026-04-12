import { motion } from 'framer-motion';
import { useSystemStore } from '../store/systemStore';

export default function ModeSwitcher() {
  const { modes, activeMode, switchMode } = useSystemStore();

  const modeColors: Record<string, string> = {
    deep: 'bg-accent-blue',
    busy: 'bg-accent-amber',
    fallback: 'bg-accent-green',
  };

  return (
    <div className="flex items-center bg-bg-tertiary rounded-xl p-1 gap-1">
      {modes.map((mode) => (
        <button
          key={mode.id}
          onClick={() => switchMode(mode.id)}
          className={`relative px-4 py-2 rounded-lg text-sm transition-colors duration-200 ${activeMode === mode.id
            ? 'text-text-primary'
            : 'text-text-muted hover:text-text-secondary'
            }`}
        >
          {activeMode === mode.id && (
            <motion.div
              layoutId="mode-indicator"
              className={`absolute inset-0 rounded-lg ${modeColors[mode.id] || 'bg-accent-blue'}`}
              style={{ opacity: 0.2 }}
              initial={false}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            />
          )}
          <span className="relative z-10 flex items-center gap-2">
            <span
              className={`w-1.5 h-1.5 rounded-full ${modeColors[mode.id] || 'bg-accent-blue'}`}
            />
            {mode.name.replace(' Mode', '')}
          </span>
        </button>
      ))}
    </div>
  );
}
