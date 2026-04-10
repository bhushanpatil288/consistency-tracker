import { motion } from 'framer-motion';

interface ProgressBlocksProps {
  completed: number;
  total: number;
  size?: 'sm' | 'md';
}

export default function ProgressBlocks({ completed, total, size = 'md' }: ProgressBlocksProps) {
  const maxBlocks = Math.min(total, 30); // Cap visual blocks at 30
  const displayCompleted = Math.min(completed, maxBlocks);
  const blockSize = size === 'sm' ? 'w-2 h-2' : 'w-2.5 h-2.5';

  return (
    <div className="flex items-center gap-1 flex-wrap">
      {Array.from({ length: maxBlocks }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: i * 0.02, type: 'spring', stiffness: 400, damping: 20 }}
          className={`${blockSize} rounded-sm ${
            i < displayCompleted
              ? 'bg-accent-green'
              : 'bg-border/50'
          }`}
        />
      ))}
      {total > 30 && (
        <span className="text-text-muted text-xs ml-1">
          +{total - 30}
        </span>
      )}
    </div>
  );
}
