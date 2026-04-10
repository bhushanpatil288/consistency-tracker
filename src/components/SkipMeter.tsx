import { motion } from 'framer-motion';

interface SkipMeterProps {
  skipCount: number;
  threshold: number;
}

export default function SkipMeter({ skipCount, threshold }: SkipMeterProps) {
  const percentage = Math.min(100, (skipCount / Math.max(threshold, 1)) * 100);
  const isFull = percentage >= 100;

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-text-muted text-xs">
          {isFull ? 'Ready when you are' : `${skipCount}/${threshold} days`}
        </span>
      </div>
      <div className="w-full h-1.5 rounded-full bg-border/30 overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${
            isFull
              ? 'bg-gradient-to-r from-accent-amber to-accent-amber/70'
              : 'bg-gradient-to-r from-accent-blue/40 to-accent-blue/20'
          }`}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>
      {isFull && (
        <motion.p
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-accent-amber/80 text-xs mt-1.5"
        >
          A gentle return might feel good ✦
        </motion.p>
      )}
    </div>
  );
}
