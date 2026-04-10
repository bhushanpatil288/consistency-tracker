import { motion } from 'framer-motion';

interface PhilosophicalTipProps {
  text: string;
  author?: string;
}

export default function PhilosophicalTip({ text, author }: PhilosophicalTipProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.5 }}
      className="rounded-xl bg-bg-tertiary/50 border border-border/50 p-6"
    >
      <div className="flex gap-3">
        <div className="w-1 rounded-full bg-accent-blue/30 shrink-0" />
        <div>
          <p className="text-text-secondary text-sm leading-relaxed italic">
            "{text}"
          </p>
          {author && (
            <p className="text-text-muted text-xs mt-3">— {author}</p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
