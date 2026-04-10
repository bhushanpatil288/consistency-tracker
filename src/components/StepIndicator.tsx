import { motion } from 'framer-motion';

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

export default function StepIndicator({ currentStep, totalSteps }: StepIndicatorProps) {
  return (
    <div className="flex items-center gap-3">
      {Array.from({ length: totalSteps }).map((_, i) => (
        <div key={i} className="flex items-center gap-3">
          <motion.div
            className="relative flex items-center justify-center"
            initial={false}
            animate={{
              scale: i === currentStep ? 1 : 0.8,
            }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          >
            <div
              className={`w-2.5 h-2.5 rounded-full transition-all duration-500 ${i < currentStep
                ? 'bg-accent-green'
                : i === currentStep
                  ? 'bg-accent-blue'
                  : 'bg-border'
                }`}
            />
            {i === currentStep && (
              <motion.div
                className="absolute inset-0 rounded-full bg-accent-blue/30"
                initial={{ scale: 1 }}
                animate={{ scale: 2, opacity: 0 }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            )}
          </motion.div>
          {i < totalSteps - 1 && (
            <div
              className={`w-8 h-px transition-colors duration-500 ${i < currentStep ? 'bg-accent-green/50' : 'bg-border'
                }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}
