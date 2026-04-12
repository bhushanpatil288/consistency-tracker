import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { getDateKey, getDaysElapsed, getDateRange } from '../utils/dates';

// ─── Types ───────────────────────────────────────────────────────

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface Practice {
  id: string;
  name: string;
  icon: string;
  categoryId: string;
  priority: number;
  skipThreshold: number;
  modes: string[]; // which modes include this practice
  createdAt: string;
}

export interface Mode {
  id: string;
  name: string;
  description: string;
  tip: string;
}

export interface DayEntry {
  date: string;
  completedPractices: string[];
  mode: string;
}

export type Theme = 'light' | 'dark';

export interface SystemState {
  // Onboarding
  isOnboarded: boolean;
  setupStep: number;

  // Challenge
  challengeDuration: number;
  challengeStartDate: string | null;

  // Modes
  modes: Mode[];
  activeMode: string;

  // Categories & Practices
  categories: Category[];
  practices: Practice[];

  // Daily log
  dailyLog: Record<string, DayEntry>;

  // Theme
  theme: Theme;
}

export interface SystemActions {
  // Setup
  setSetupStep: (step: number) => void;
  setChallengeDuration: (days: number) => void;
  completeSetup: () => void;

  // Categories
  addCategory: (category: Category) => void;
  removeCategory: (id: string) => void;
  updateCategories: (categories: Category[]) => void;

  // Practices
  addPractice: (practice: Practice) => void;
  removePractice: (id: string) => void;
  updatePractice: (id: string, updates: Partial<Practice>) => void;

  // Daily actions
  togglePracticeForDay: (practiceId: string, date?: string) => void;
  switchMode: (modeId: string) => void;

  // Computed
  getProgress: (practiceId: string) => number;
  getSkipCount: (practiceId: string) => number;
  getRecommendedPractices: () => Practice[];
  getDaysSinceStart: () => number;
  getChallengeProgress: () => number;
  isPracticeCompletedToday: (practiceId: string) => boolean;
  getActivePractices: () => Practice[];
  getChartData: () => { date: string; count: number; total: number }[];
  getCategoryDistribution: () => { name: string; value: number; color: string }[];

  // Theme
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;

  // System
  exportData: () => string;
  resetSystem: () => void;
  loadSampleData: (data: { dailyLog: Record<string, DayEntry>; challengeStartDate: string }) => void;
}

// ─── Default values ──────────────────────────────────────────────

const defaultModes: Mode[] = [
  {
    id: 'deep',
    name: 'Deep Mode',
    description: 'For focused, intentional periods of life',
    tip: 'In deep mode, you pursue all your practices with full presence. This is where identity is forged.',
  },
  {
    id: 'busy',
    name: 'Busy Mode',
    description: 'For work-heavy or demanding periods',
    tip: 'Life gets intense sometimes. In busy mode, focus only on what keeps you grounded.',
  },
  {
    id: 'fallback',
    name: 'Fallback Mode',
    description: 'For low energy or survival periods',
    tip: 'Even maintaining 1% is powerful during chaos. You are still showing up.',
  },
];

const defaultCategories: Category[] = [
  { id: 'mind', name: 'Mind', icon: 'Brain', color: '#8b7ec8' },
  { id: 'body', name: 'Body', icon: 'Heart', color: '#5cb78a' },
  { id: 'work', name: 'Work', icon: 'Briefcase', color: '#4a7dff' },
  { id: 'study', name: 'Study', icon: 'BookOpen', color: '#d4a853' },
];

// Helper to apply theme class to <html>
const applyThemeClass = (theme: Theme) => {
  if (typeof document !== 'undefined') {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }
};

const initialState: SystemState = {
  isOnboarded: false,
  setupStep: 0,
  challengeDuration: 30,
  challengeStartDate: null,
  modes: defaultModes,
  activeMode: 'deep',
  categories: defaultCategories,
  practices: [],
  dailyLog: {},
  theme: 'light',
};

// ─── Store ───────────────────────────────────────────────────────

export const useSystemStore = create<SystemState & SystemActions>()(
  persist(
    (set, get) => ({
      ...initialState,

      // ── Setup ──────────────────────────────────────────────
      setSetupStep: (step) => set({ setupStep: step }),

      setChallengeDuration: (days) => set({ challengeDuration: days }),

      completeSetup: () =>
        set({
          isOnboarded: true,
          challengeStartDate: getDateKey(),
          setupStep: 0,
        }),

      // ── Categories ─────────────────────────────────────────
      addCategory: (category) =>
        set((state) => ({
          categories: [...state.categories, category],
        })),

      removeCategory: (id) =>
        set((state) => ({
          categories: state.categories.filter((c) => c.id !== id),
          practices: state.practices.filter((p) => p.categoryId !== id),
        })),

      updateCategories: (categories) => set({ categories }),

      // ── Practices ──────────────────────────────────────────
      addPractice: (practice) =>
        set((state) => ({
          practices: [...state.practices, practice],
        })),

      removePractice: (id) =>
        set((state) => ({
          practices: state.practices.filter((p) => p.id !== id),
        })),

      updatePractice: (id, updates) =>
        set((state) => ({
          practices: state.practices.map((p) =>
            p.id === id ? { ...p, ...updates } : p
          ),
        })),

      // ── Daily Actions ──────────────────────────────────────
      togglePracticeForDay: (practiceId, date) => {
        const dateKey = date || getDateKey();
        set((state) => {
          const existing = state.dailyLog[dateKey];
          if (existing) {
            const completed = existing.completedPractices.includes(practiceId)
              ? existing.completedPractices.filter((id) => id !== practiceId)
              : [...existing.completedPractices, practiceId];
            return {
              dailyLog: {
                ...state.dailyLog,
                [dateKey]: { ...existing, completedPractices: completed },
              },
            };
          }
          return {
            dailyLog: {
              ...state.dailyLog,
              [dateKey]: {
                date: dateKey,
                completedPractices: [practiceId],
                mode: state.activeMode,
              },
            },
          };
        });
      },

      switchMode: (modeId) => set({ activeMode: modeId }),

      // ── Theme ───────────────────────────────────────────────
      toggleTheme: () => {
        const next = get().theme === 'light' ? 'dark' : 'light';
        applyThemeClass(next);
        set({ theme: next });
      },

      setTheme: (theme) => {
        applyThemeClass(theme);
        set({ theme });
      },

      // ── Computed ───────────────────────────────────────────
      getProgress: (practiceId) => {
        const { dailyLog } = get();
        return Object.values(dailyLog).filter((entry) =>
          entry.completedPractices.includes(practiceId)
        ).length;
      },

      getSkipCount: (practiceId) => {
        const { dailyLog, challengeStartDate } = get();
        if (!challengeStartDate) return 0;

        const today = getDateKey();
        const dates = getDateRange(challengeStartDate, today);
        let skipCount = 0;

        // Count consecutive skips from the end (today backward)
        for (let i = dates.length - 1; i >= 0; i--) {
          const entry = dailyLog[dates[i]];
          if (entry && entry.completedPractices.includes(practiceId)) {
            break;
          }
          skipCount++;
        }
        return skipCount;
      },

      getRecommendedPractices: () => {
        const state = get();
        const activePractices = state.practices.filter((p) =>
          p.modes.includes(state.activeMode)
        );

        return activePractices
          .filter((practice) => {
            const skipCount = state.getSkipCount(practice.id);
            // Adjust threshold based on priority of completed practices
            const priorityBonus = activePractices
              .filter((p) => p.id !== practice.id && state.isPracticeCompletedToday(p.id))
              .reduce((sum, p) => sum + Math.max(0, p.priority), 0);
            return skipCount >= Math.max(1, practice.skipThreshold - priorityBonus);
          })
          .sort((a, b) => {
            const skipA = state.getSkipCount(a.id);
            const skipB = state.getSkipCount(b.id);
            return skipB - skipA; // Most skipped first
          });
      },

      getDaysSinceStart: () => {
        const { challengeStartDate } = get();
        if (!challengeStartDate) return 0;
        return getDaysElapsed(challengeStartDate);
      },

      getChallengeProgress: () => {
        const { challengeDuration } = get();
        const days = get().getDaysSinceStart();
        return Math.min(100, (days / challengeDuration) * 100);
      },

      isPracticeCompletedToday: (practiceId) => {
        const { dailyLog } = get();
        const today = getDateKey();
        return dailyLog[today]?.completedPractices.includes(practiceId) ?? false;
      },

      getActivePractices: () => {
        const { practices, activeMode } = get();
        return practices.filter((p) => p.modes.includes(activeMode));
      },

      getChartData: () => {
        const { dailyLog, challengeStartDate, practices, activeMode } = get();
        if (!challengeStartDate) return [];

        const today = getDateKey();
        const dates = getDateRange(challengeStartDate, today);
        const activePracticeCount = practices.filter((p) =>
          p.modes.includes(activeMode)
        ).length;

        return dates.map((date) => ({
          date,
          count: dailyLog[date]?.completedPractices.length ?? 0,
          total: activePracticeCount,
        }));
      },

      getCategoryDistribution: () => {
        const { dailyLog, practices, categories } = get();
        const completionMap: Record<string, number> = {};

        Object.values(dailyLog).forEach((entry) => {
          entry.completedPractices.forEach((pid) => {
            const practice = practices.find((p) => p.id === pid);
            if (practice) {
              completionMap[practice.categoryId] =
                (completionMap[practice.categoryId] || 0) + 1;
            }
          });
        });

        return categories.map((cat) => ({
          name: cat.name,
          value: completionMap[cat.id] || 0,
          color: cat.color,
        }));
      },

      // ── System ─────────────────────────────────────────────
      exportData: () => {
        const state = get();
        return JSON.stringify(
          {
            challengeDuration: state.challengeDuration,
            challengeStartDate: state.challengeStartDate,
            categories: state.categories,
            practices: state.practices,
            dailyLog: state.dailyLog,
            modes: state.modes,
          },
          null,
          2
        );
      },

      resetSystem: () => {
        set(initialState);
        localStorage.removeItem('consistency-system');
      },

      loadSampleData: (data) =>
        set({
          dailyLog: data.dailyLog,
          challengeStartDate: data.challengeStartDate,
        }),
    }),
    {
      name: 'consistency-system',
      onRehydrateStorage: () => (state) => {
        if (state?.theme) {
          applyThemeClass(state.theme);
        }
      },
    }
  )
);
