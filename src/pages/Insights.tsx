import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadarChart, PolarGrid, PolarAngleAxis, Radar,
  BarChart, Bar, Cell,
} from 'recharts';
import { Download, RotateCcw, Sun, Star, Trophy, Zap, Shield, Waves, Fingerprint, Sparkles } from 'lucide-react';
import { useSystemStore } from '../store/systemStore';
import { generateInsights } from '../utils/insights';
import { getSamplePractices, getSampleDailyLog } from '../utils/sampleData';

const insightIcons: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Sun, Star, Trophy, Zap, Shield, Waves, Fingerprint, Sparkles,
};

export default function Insights() {
  const navigate = useNavigate();
  const store = useSystemStore();
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  useEffect(() => {
    if (!store.isOnboarded) {
      navigate('/', { replace: true });
    }
  }, [store.isOnboarded, navigate]);

  // Generate chart data
  const chartData = useMemo(() => store.getChartData(), [store.dailyLog, store.challengeStartDate, store.practices, store.activeMode]);
  const categoryDist = useMemo(() => store.getCategoryDistribution(), [store.dailyLog, store.practices, store.categories]);

  // Format chart data for display
  const areaData = useMemo(() => {
    return chartData.map((d, i) => ({
      day: i + 1,
      completed: d.count,
      date: d.date,
    }));
  }, [chartData]);

  const radarData = useMemo(() => {
    return categoryDist.map((d) => ({
      category: d.name,
      value: d.value,
      fullMark: Math.max(...categoryDist.map((c) => c.value), 1),
    }));
  }, [categoryDist]);

  const barData = useMemo(() => {
    return categoryDist.map((d) => ({
      name: d.name,
      power: d.value,
      color: d.color,
    }));
  }, [categoryDist]);

  // Generate insights
  const insights = useMemo(
    () => generateInsights(store.dailyLog, store.practices, store.categories, store.challengeStartDate),
    [store.dailyLog, store.practices, store.categories, store.challengeStartDate]
  );

  // Load sample data for demo
  function loadSample() {
    const samplePractices = getSamplePractices();
    const { dailyLog, challengeStartDate } = getSampleDailyLog(samplePractices);

    // Add sample practices if none exist
    if (store.practices.length === 0) {
      samplePractices.forEach((p) => store.addPractice(p));
    }

    store.loadSampleData({ dailyLog, challengeStartDate });
  }

  function handleExport() {
    const data = store.exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'consistency-system-export.json';
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleReset() {
    store.resetSystem();
    navigate('/', { replace: true });
  }

  if (!store.isOnboarded) return null;

  const hasData = Object.keys(store.dailyLog).length > 0;

  return (
    <div className="min-h-screen pb-24">
      <header className="px-6 pt-6 pb-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-2xl font-light text-text-primary tracking-tight mb-1">
            Insights
          </h1>
          <p className="text-text-secondary text-sm">
            Patterns from your consistency journey
          </p>
        </div>
      </header>

      <main className="px-6">
        <div className="max-w-3xl mx-auto space-y-8">
          {/* Load sample data button (if no data) */}
          {!hasData && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 rounded-xl bg-bg-secondary border border-border text-center"
            >
              <p className="text-text-secondary text-sm mb-4">
                No data yet. You can load sample data to preview insights.
              </p>
              <button
                onClick={loadSample}
                className="px-5 py-2.5 rounded-lg bg-accent-blue/10 text-accent-blue text-sm hover:bg-accent-blue/20 transition-colors"
              >
                Load Sample Data
              </button>
            </motion.div>
          )}

          {hasData && (
            <>
              {/* Consistency Over Time */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <h2 className="text-text-secondary text-xs uppercase tracking-wider mb-4 flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-accent-blue" />
                  Consistency over time
                </h2>
                <div className="p-5 rounded-xl bg-bg-secondary border border-border">
                  <ResponsiveContainer width="100%" height={220}>
                    <AreaChart data={areaData}>
                      <defs>
                        <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#4a7dff" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#4a7dff" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#2a2a3e" />
                      <XAxis
                        dataKey="day"
                        stroke="#55556a"
                        fontSize={11}
                        tickLine={false}
                        axisLine={false}
                      />
                      <YAxis
                        stroke="#55556a"
                        fontSize={11}
                        tickLine={false}
                        axisLine={false}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#1a1a2e',
                          border: '1px solid #2a2a3e',
                          borderRadius: '8px',
                          color: '#e8e8ed',
                          fontSize: '12px',
                        }}
                        labelFormatter={(val) => `Day ${val}`}
                      />
                      <Area
                        type="monotone"
                        dataKey="completed"
                        stroke="#4a7dff"
                        fillOpacity={1}
                        fill="url(#colorCompleted)"
                        strokeWidth={2}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </motion.section>

              {/* Category Distribution */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h2 className="text-text-secondary text-xs uppercase tracking-wider mb-4 flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-accent-purple" />
                  Category balance
                </h2>
                <div className="p-5 rounded-xl bg-bg-secondary border border-border">
                  <ResponsiveContainer width="100%" height={260}>
                    <RadarChart data={radarData}>
                      <PolarGrid stroke="#2a2a3e" />
                      <PolarAngleAxis
                        dataKey="category"
                        stroke="#8888a0"
                        fontSize={12}
                      />
                      <Radar
                        name="Practices"
                        dataKey="value"
                        stroke="#8b7ec8"
                        fill="#8b7ec8"
                        fillOpacity={0.2}
                        strokeWidth={2}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </motion.section>

              {/* Power Gained */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <h2 className="text-text-secondary text-xs uppercase tracking-wider mb-4 flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-accent-green" />
                  Power gained
                </h2>
                <div className="p-5 rounded-xl bg-bg-secondary border border-border">
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={barData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#2a2a3e" />
                      <XAxis
                        dataKey="name"
                        stroke="#55556a"
                        fontSize={11}
                        tickLine={false}
                        axisLine={false}
                      />
                      <YAxis
                        stroke="#55556a"
                        fontSize={11}
                        tickLine={false}
                        axisLine={false}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#1a1a2e',
                          border: '1px solid #2a2a3e',
                          borderRadius: '8px',
                          color: '#e8e8ed',
                          fontSize: '12px',
                        }}
                      />
                      <Bar dataKey="power" radius={[6, 6, 0, 0]}>
                        {barData.map((entry, index) => (
                          <Cell key={index} fill={entry.color} fillOpacity={0.7} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </motion.section>

              {/* AI Insights */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <h2 className="text-text-secondary text-xs uppercase tracking-wider mb-4 flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-accent-amber" />
                  Reflections
                </h2>
                <div className="space-y-3">
                  {insights.map((insight, i) => {
                    const Icon = insightIcons[insight.icon] || Sparkles;
                    const borderColor =
                      insight.type === 'positive'
                        ? 'border-accent-green/20'
                        : insight.type === 'gentle'
                          ? 'border-accent-amber/20'
                          : 'border-border';

                    return (
                      <motion.div
                        key={insight.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + i * 0.1 }}
                        className={`p-5 rounded-xl bg-bg-secondary border ${borderColor}`}
                      >
                        <div className="flex gap-4">
                          <div className="w-10 h-10 rounded-lg bg-bg-tertiary flex items-center justify-center shrink-0">
                            <Icon size={18} className="text-text-secondary" />
                          </div>
                          <div>
                            <h3 className="text-text-primary text-sm font-medium mb-1">
                              {insight.title}
                            </h3>
                            <p className="text-text-secondary text-sm leading-relaxed">
                              {insight.description}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.section>
            </>
          )}

          {/* Actions */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <button
              onClick={handleExport}
              className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-bg-secondary border border-border text-text-secondary text-sm hover:border-border-light transition-colors flex-1"
            >
              <Download size={16} />
              Export Data (JSON)
            </button>

            {!showResetConfirm ? (
              <button
                onClick={() => setShowResetConfirm(true)}
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-bg-secondary border border-border text-text-muted text-sm hover:border-border-light transition-colors flex-1"
              >
                <RotateCcw size={16} />
                Reset System
              </button>
            ) : (
              <div className="flex gap-2 flex-1">
                <button
                  onClick={handleReset}
                  className="flex-1 px-4 py-3 rounded-xl bg-accent-amber/10 border border-accent-amber/20 text-accent-amber text-sm"
                >
                  Confirm Reset
                </button>
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="px-4 py-3 rounded-xl bg-bg-secondary border border-border text-text-muted text-sm"
                >
                  Cancel
                </button>
              </div>
            )}
          </motion.section>
        </div>
      </main>
    </div>
  );
}
