import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { getIconComponent } from './IconPicker';
import ProgressBlocks from './ProgressBlocks';
import SkipMeter from './SkipMeter';
import type { Practice, Category } from '../store/systemStore';

interface PracticeCardProps {
  practice: Practice;
  category: Category | undefined;
  progress: number;
  skipCount: number;
  isCompletedToday: boolean;
  challengeDuration: number;
  onToggle: () => void;
}

export default function PracticeCard({
  practice,
  category,
  progress,
  skipCount,
  isCompletedToday,
  challengeDuration,
  onToggle,
}: PracticeCardProps) {
  const Icon = getIconComponent(practice.icon);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      className={`relative rounded-xl border p-5 transition-all duration-300 ${
        isCompletedToday
          ? 'bg-accent-green/5 border-accent-green/20'
          : 'bg-bg-secondary border-border hover:border-border-light'
      }`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: `${category?.color || '#4a7dff'}15` }}
          >
            <Icon size={20} style={{ color: category?.color || '#4a7dff' }} />
          </div>
          <div>
            <h3 className="text-text-primary text-sm font-medium">{practice.name}</h3>
            <p className="text-text-muted text-xs">{category?.name}</p>
          </div>
        </div>

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onToggle}
          className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-300 ${
            isCompletedToday
              ? 'bg-accent-green text-bg-primary'
              : 'bg-bg-tertiary text-text-muted hover:text-text-secondary hover:bg-bg-elevated'
          }`}
        >
          <Check size={16} />
        </motion.button>
      </div>

      <div className="space-y-3">
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-text-muted text-xs">Progress</span>
            <span className="text-text-muted text-xs">{progress} / {challengeDuration}</span>
          </div>
          <ProgressBlocks completed={progress} total={challengeDuration} size="sm" />
        </div>

        <SkipMeter skipCount={skipCount} threshold={practice.skipThreshold} />
      </div>

      {isCompletedToday && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute top-3 right-14 text-accent-green/60 text-xs"
        >
          ✦ done today
        </motion.div>
      )}
    </motion.div>
  );
}
