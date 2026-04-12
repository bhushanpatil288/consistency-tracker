import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useSystemStore } from '../store/systemStore';
import PracticeCard from '../components/PracticeCard';
import ModeSwitcher from '../components/ModeSwitcher';
import ThemeToggle from '../components/ThemeToggle';

const modeTips: Record<string, string[]> = {
  deep: [
    'Deep mode is active. Give your full presence to what matters.',
    'This is where identity is forged — through intentional practice.',
    'You are in your most focused phase. Trust the process.',
  ],
  busy: [
    'Life is demanding right now. Focus on what keeps you grounded.',
    'Even partial engagement builds momentum. You are still here.',
    'Busy mode means less is expected — but every action counts more.',
  ],
  fallback: [
    'Even maintaining 1% is powerful during chaos.',
    'You can rest. You can pause. Showing up in any way is enough.',
    'Fallback mode is an act of self-compassion, not defeat.',
  ],
};

export default function Dashboard() {
  const navigate = useNavigate();
  const store = useSystemStore();

  useEffect(() => {
    if (!store.isOnboarded) {
      navigate('/', { replace: true });
    }
  }, [store.isOnboarded, navigate]);

  if (!store.isOnboarded) return null;

  const activePractices = store.getActivePractices();
  const recommended = store.getRecommendedPractices();
  const daysSinceStart = store.getDaysSinceStart();
  const challengeProgress = store.getChallengeProgress();
  const activeModeTips = modeTips[store.activeMode] || modeTips.deep;
  const tip = activeModeTips[daysSinceStart % activeModeTips.length];
  const challengeComplete = challengeProgress >= 100;

  // Count today's completions
  const todayCompleted = activePractices.filter((p) =>
    store.isPracticeCompletedToday(p.id)
  ).length;

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <header className="px-6 pt-6 pb-4">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-xl font-light text-text-primary tracking-tight">
                Day {daysSinceStart + 1}
              </h1>
              <p className="text-text-muted text-xs mt-1">
                of {store.challengeDuration} day journey
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-text-secondary text-sm">
                  {todayCompleted}/{activePractices.length}
                </p>
                <p className="text-text-muted text-xs">today</p>
              </div>
              <ThemeToggle />
              <div className="w-12 h-12 rounded-xl bg-bg-secondary border border-border flex items-center justify-center">
                <Sparkles size={20} className="text-accent-blue" />
              </div>
            </div>
          </div>

          {/* Challenge progress bar */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-text-muted text-xs">Challenge progress</span>
              <span className="text-text-muted text-xs">{Math.round(challengeProgress)}%</span>
            </div>
            <div className="w-full h-1 rounded-full bg-border/30 overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-accent-blue/60 to-accent-blue"
                initial={{ width: 0 }}
                animate={{ width: `${challengeProgress}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
              />
            </div>
          </div>

          {/* Mode switcher */}
          <ModeSwitcher />
        </div>
      </header>

      <main className="px-6">
        <div className="max-w-2xl mx-auto space-y-8">
          {/* Motivational tip */}
          <motion.div
            key={store.activeMode}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-xl bg-bg-secondary/50 border border-border/30"
          >
            <p className="text-text-secondary text-sm italic leading-relaxed">
              "{tip}"
            </p>
          </motion.div>

          {/* Challenge complete message */}
          {challengeComplete && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-6 rounded-xl bg-accent-green/5 border border-accent-green/20 text-center"
            >
              <Sparkles size={24} className="text-accent-green mx-auto mb-3" />
              <h2 className="text-text-primary text-lg font-light mb-2">
                Challenge Complete
              </h2>
              <p className="text-text-secondary text-sm mb-4">
                You maintained your identity for {store.challengeDuration} days.
                Visit Insights to see your journey.
              </p>
              <button
                onClick={() => navigate('/insights')}
                className="px-5 py-2 rounded-lg bg-accent-green/10 text-accent-green text-sm hover:bg-accent-green/20 transition-colors"
              >
                View Insights
              </button>
            </motion.div>
          )}

          {/* Recommended practices */}
          {recommended.length > 0 && (
            <section>
              <h2 className="text-text-secondary text-xs uppercase tracking-wider mb-4 flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-accent-amber" />
                You may focus on these today
              </h2>
              <div className="grid gap-3">
                <AnimatePresence>
                  {recommended.map((practice) => {
                    const category = store.categories.find(
                      (c) => c.id === practice.categoryId
                    );
                    return (
                      <PracticeCard
                        key={practice.id}
                        practice={practice}
                        category={category}
                        progress={store.getProgress(practice.id)}
                        skipCount={store.getSkipCount(practice.id)}
                        isCompletedToday={store.isPracticeCompletedToday(practice.id)}
                        challengeDuration={store.challengeDuration}
                        onToggle={() => store.togglePracticeForDay(practice.id)}
                      />
                    );
                  })}
                </AnimatePresence>
              </div>
            </section>
          )}

          {/* All practices */}
          <section>
            <h2 className="text-text-secondary text-xs uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-accent-blue" />
              All practices
            </h2>
            <div className="grid gap-3">
              <AnimatePresence>
                {activePractices
                  .filter((p) => !recommended.find((r) => r.id === p.id))
                  .map((practice) => {
                    const category = store.categories.find(
                      (c) => c.id === practice.categoryId
                    );
                    return (
                      <PracticeCard
                        key={practice.id}
                        practice={practice}
                        category={category}
                        progress={store.getProgress(practice.id)}
                        skipCount={store.getSkipCount(practice.id)}
                        isCompletedToday={store.isPracticeCompletedToday(practice.id)}
                        challengeDuration={store.challengeDuration}
                        onToggle={() => store.togglePracticeForDay(practice.id)}
                      />
                    );
                  })}
              </AnimatePresence>
            </div>
          </section>

          {activePractices.length === 0 && (
            <div className="text-center py-12">
              <p className="text-text-muted text-sm">
                No practices are active in this mode.
              </p>
              <p className="text-text-muted text-xs mt-2">
                Switch modes or add more practices to your system.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
