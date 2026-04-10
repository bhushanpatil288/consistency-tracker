import type { DayEntry, Practice, Category } from '../store/systemStore';

interface InsightResult {
  id: string;
  icon: string;
  title: string;
  description: string;
  type: 'positive' | 'neutral' | 'gentle';
}

/**
 * Generate mock "AI" insights from the user's data.
 * Analyzes patterns and returns encouraging observations.
 */
export function generateInsights(
  dailyLog: Record<string, DayEntry>,
  practices: Practice[],
  categories: Category[],
  challengeStartDate: string | null
): InsightResult[] {
  const insights: InsightResult[] = [];
  const entries = Object.values(dailyLog);

  if (entries.length === 0) {
    return [
      {
        id: 'no-data',
        icon: 'Sparkles',
        title: 'Your journey begins',
        description:
          'Start completing practices to see insights about your patterns. Every small action builds the picture.',
        type: 'neutral',
      },
    ];
  }

  // 1. Total showing-up days
  const activeDays = entries.filter((e) => e.completedPractices.length > 0).length;
  const totalDays = entries.length;
  const showUpRate = Math.round((activeDays / Math.max(totalDays, 1)) * 100);

  insights.push({
    id: 'show-up-rate',
    icon: 'Sun',
    title: `You showed up ${showUpRate}% of the time`,
    description:
      showUpRate >= 70
        ? 'Your consistency is remarkable. You are building deep identity through presence.'
        : showUpRate >= 40
          ? 'You maintained momentum through different phases of life. That takes real strength.'
          : 'Every time you showed up, it mattered. The days you rested were part of the process too.',
    type: showUpRate >= 50 ? 'positive' : 'gentle',
  });

  // 2. Most consistent category
  const categoryCompletions: Record<string, number> = {};
  entries.forEach((entry) => {
    entry.completedPractices.forEach((pid) => {
      const practice = practices.find((p) => p.id === pid);
      if (practice) {
        categoryCompletions[practice.categoryId] =
          (categoryCompletions[practice.categoryId] || 0) + 1;
      }
    });
  });

  const sortedCategories = Object.entries(categoryCompletions).sort(
    ([, a], [, b]) => b - a
  );

  if (sortedCategories.length > 0) {
    const topCatId = sortedCategories[0][0];
    const topCat = categories.find((c) => c.id === topCatId);
    if (topCat) {
      insights.push({
        id: 'top-category',
        icon: 'Trophy',
        title: `Your strongest area: ${topCat.name}`,
        description: `You were most consistent in ${topCat.name} practices. This reveals where your natural discipline lives.`,
        type: 'positive',
      });
    }
  }

  // 3. Check for dips (less activity in middle period)
  if (entries.length >= 10) {
    const firstThird = entries.slice(0, Math.floor(entries.length / 3));
    const middleThird = entries.slice(
      Math.floor(entries.length / 3),
      Math.floor((entries.length * 2) / 3)
    );

    const firstAvg =
      firstThird.reduce((s, e) => s + e.completedPractices.length, 0) /
      firstThird.length;
    const middleAvg =
      middleThird.reduce((s, e) => s + e.completedPractices.length, 0) /
      middleThird.length;

    if (middleAvg < firstAvg * 0.7) {
      const droppedCats = sortedCategories.slice(-1);
      const droppedCat = droppedCats.length > 0
        ? categories.find((c) => c.id === droppedCats[0][0])
        : null;

      insights.push({
        id: 'mid-dip',
        icon: 'Waves',
        title: 'You navigated a quieter phase',
        description: droppedCat
          ? `${droppedCat.name} practices dipped during the middle phase — that's natural. What matters is you adapted instead of quitting.`
          : 'Activity dipped mid-challenge. This is completely natural — the fact that you continued shows resilience.',
        type: 'gentle',
      });
    }
  }

  // 4. Most completed practice
  const practiceCompletions: Record<string, number> = {};
  entries.forEach((entry) => {
    entry.completedPractices.forEach((pid) => {
      practiceCompletions[pid] = (practiceCompletions[pid] || 0) + 1;
    });
  });

  const topPracticeEntry = Object.entries(practiceCompletions).sort(
    ([, a], [, b]) => b - a
  )[0];

  if (topPracticeEntry) {
    const topPractice = practices.find((p) => p.id === topPracticeEntry[0]);
    if (topPractice) {
      insights.push({
        id: 'top-practice',
        icon: 'Star',
        title: `${topPractice.name} is your anchor`,
        description: `You completed ${topPractice.name} ${topPracticeEntry[1]} times. This practice is becoming part of who you are.`,
        type: 'positive',
      });
    }
  }

  // 5. Mode usage insight
  const modeUsage: Record<string, number> = {};
  entries.forEach((entry) => {
    modeUsage[entry.mode] = (modeUsage[entry.mode] || 0) + 1;
  });

  const usedFallback = modeUsage['fallback'] || 0;
  if (usedFallback > 0) {
    insights.push({
      id: 'fallback-used',
      icon: 'Shield',
      title: 'You used Fallback Mode wisely',
      description: `You shifted to Fallback Mode for ${usedFallback} day${usedFallback > 1 ? 's' : ''}. This shows self-awareness — adapting to life instead of fighting it.`,
      type: 'positive',
    });
  }

  // 6. Total power gained
  const totalCompletions = Object.values(practiceCompletions).reduce(
    (s, v) => s + v,
    0
  );

  insights.push({
    id: 'total-power',
    icon: 'Zap',
    title: `${totalCompletions} moments of showing up`,
    description:
      'Each completion was a vote for the person you are becoming. This is compound growth in action.',
    type: 'positive',
  });

  // 7. Identity statement
  if (challengeStartDate && activeDays > 5) {
    insights.push({
      id: 'identity',
      icon: 'Fingerprint',
      title: 'You maintained your identity',
      description:
        'Through busy days, low energy days, and everything in between — you kept returning. That is not discipline. That is identity.',
      type: 'positive',
    });
  }

  return insights;
}
