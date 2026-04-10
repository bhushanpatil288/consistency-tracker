import type { DayEntry, Practice, Category } from '../store/systemStore';
import { getDateKey } from './dates';
import { format, subDays } from 'date-fns';

/**
 * Generate sample practices for demo/development.
 */
export function getSamplePractices(): Practice[] {
  return [
    {
      id: 'p-meditation',
      name: 'Meditation',
      icon: 'Brain',
      categoryId: 'mind',
      priority: 2,
      skipThreshold: 3,
      modes: ['deep', 'busy', 'fallback'],
      createdAt: getDateKey(),
    },
    {
      id: 'p-journaling',
      name: 'Journaling',
      icon: 'PenLine',
      categoryId: 'mind',
      priority: 1,
      skipThreshold: 4,
      modes: ['deep', 'busy'],
      createdAt: getDateKey(),
    },
    {
      id: 'p-exercise',
      name: 'Exercise',
      icon: 'Dumbbell',
      categoryId: 'body',
      priority: 2,
      skipThreshold: 2,
      modes: ['deep', 'busy'],
      createdAt: getDateKey(),
    },
    {
      id: 'p-walk',
      name: 'Walk',
      icon: 'Footprints',
      categoryId: 'body',
      priority: 0,
      skipThreshold: 5,
      modes: ['deep', 'busy', 'fallback'],
      createdAt: getDateKey(),
    },
    {
      id: 'p-deepwork',
      name: 'Deep Work',
      icon: 'Monitor',
      categoryId: 'work',
      priority: 3,
      skipThreshold: 2,
      modes: ['deep'],
      createdAt: getDateKey(),
    },
    {
      id: 'p-emails',
      name: 'Clear Inbox',
      icon: 'Mail',
      categoryId: 'work',
      priority: -1,
      skipThreshold: 7,
      modes: ['deep', 'busy'],
      createdAt: getDateKey(),
    },
    {
      id: 'p-reading',
      name: 'Reading',
      icon: 'BookOpen',
      categoryId: 'study',
      priority: 1,
      skipThreshold: 3,
      modes: ['deep', 'busy', 'fallback'],
      createdAt: getDateKey(),
    },
    {
      id: 'p-course',
      name: 'Course Work',
      icon: 'GraduationCap',
      categoryId: 'study',
      priority: 2,
      skipThreshold: 4,
      modes: ['deep'],
      createdAt: getDateKey(),
    },
  ];
}

/**
 * Generate 30 days of sample daily log data.
 */
export function getSampleDailyLog(practices: Practice[]): {
  dailyLog: Record<string, DayEntry>;
  challengeStartDate: string;
} {
  const today = new Date();
  const startDate = subDays(today, 29);
  const challengeStartDate = format(startDate, 'yyyy-MM-dd');
  const dailyLog: Record<string, DayEntry> = {};

  const modes = ['deep', 'busy', 'fallback'];

  for (let i = 0; i < 30; i++) {
    const date = format(subDays(today, 29 - i), 'yyyy-MM-dd');

    // Simulate realistic completion - not every day, not every practice
    const completionChance = 0.5 + Math.sin(i * 0.3) * 0.3; // Varies over time
    const completedPractices: string[] = [];

    practices.forEach((p) => {
      if (Math.random() < completionChance) {
        completedPractices.push(p.id);
      }
    });

    // Some days have zero completions (that's okay)
    if (completedPractices.length > 0 || Math.random() < 0.3) {
      const modeIndex = i < 10 ? 0 : i < 20 ? 1 : i < 25 ? 2 : 0;
      dailyLog[date] = {
        date,
        completedPractices,
        mode: modes[modeIndex],
      };
    }
  }

  return { dailyLog, challengeStartDate };
}

/**
 * Default categories with their colors.
 */
export const defaultCategories: Category[] = [
  { id: 'mind', name: 'Mind', icon: 'Brain', color: '#8b7ec8' },
  { id: 'body', name: 'Body', icon: 'Heart', color: '#5cb78a' },
  { id: 'work', name: 'Work', icon: 'Briefcase', color: '#4a7dff' },
  { id: 'study', name: 'Study', icon: 'BookOpen', color: '#d4a853' },
];
