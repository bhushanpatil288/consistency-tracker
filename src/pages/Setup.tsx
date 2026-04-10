import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Plus, X, Check, Sparkles } from 'lucide-react';
import { useSystemStore } from '../store/systemStore';
import type { Practice, Category } from '../store/systemStore';
import StepIndicator from '../components/StepIndicator';
import PhilosophicalTip from '../components/PhilosophicalTip';
import IconPicker, { getIconComponent } from '../components/IconPicker';

const TOTAL_STEPS = 4;

const durationOptions = [
  { value: 30, label: '30 days', desc: 'Build momentum' },
  { value: 60, label: '60 days', desc: 'Deepen patterns' },
  { value: 90, label: '90 days', desc: 'Transform identity' },
  { value: 365, label: '365 days', desc: 'Become the system' },
];

const categoryColors = ['#8b7ec8', '#5cb78a', '#4a7dff', '#d4a853', '#e07a7a', '#7ac8c8', '#c87ab0', '#b0c87a'];

const tips: Record<number, { text: string; author?: string }> = {
  0: {
    text: "Longer challenges build identity. Shorter ones build momentum. Both are valuable — choose what resonates with where you are right now.",
  },
  1: {
    text: "Life has seasons. Deep mode is for flourishing times. Busy mode is for survival. Fallback mode is for when you need grace. Design for all three.",
  },
  2: {
    text: "Categories represent the dimensions of your identity. Mind, Body, Work, Study — but you can define your own. What matters is that they feel true to you.",
  },
  3: {
    text: "Each practice is a small vote for the person you want to become. Don't overthink it. Even 5 minutes of any practice counts as a full completion.",
  },
};

export default function Setup() {
  const navigate = useNavigate();
  const store = useSystemStore();
  const [step, setStep] = useState(0);
  const [customDuration, setCustomDuration] = useState('');
  const [selectedDuration, setSelectedDuration] = useState(store.challengeDuration);
  const [categories, setCategories] = useState<Category[]>(store.categories);
  const [practices, setPractices] = useState<Practice[]>(store.practices);
  const [newCatName, setNewCatName] = useState('');
  const [newCatIcon, setNewCatIcon] = useState('CircleDot');

  // Practice form state
  const [newPracticeName, setNewPracticeName] = useState('');
  const [newPracticeIcon, setNewPracticeIcon] = useState('CircleDot');
  const [newPracticeCat, setNewPracticeCat] = useState('');
  const [newPracticePriority, setNewPracticePriority] = useState(0);
  const [newPracticeThreshold, setNewPracticeThreshold] = useState(3);
  const [newPracticeModes, setNewPracticeModes] = useState<string[]>(['deep', 'busy', 'fallback']);

  const direction = 1; // Always forward for animation direction

  function handleNext() {
    if (step < TOTAL_STEPS - 1) {
      setStep(step + 1);
    } else {
      // Final step — complete setup
      store.setChallengeDuration(selectedDuration);
      store.updateCategories(categories);
      practices.forEach((p) => {
        if (!store.practices.find((sp) => sp.id === p.id)) {
          store.addPractice(p);
        }
      });
      store.completeSetup();
      navigate('/dashboard', { replace: true });
    }
  }

  function handleBack() {
    if (step > 0) setStep(step - 1);
    else navigate('/');
  }

  function addCategory() {
    if (!newCatName.trim()) return;
    const id = `cat-${Date.now()}`;
    const colorIndex = categories.length % categoryColors.length;
    setCategories([
      ...categories,
      { id, name: newCatName.trim(), icon: newCatIcon, color: categoryColors[colorIndex] },
    ]);
    setNewCatName('');
    setNewCatIcon('CircleDot');
  }

  function removeCategory(id: string) {
    setCategories(categories.filter((c) => c.id !== id));
    setPractices(practices.filter((p) => p.categoryId !== id));
  }

  function addPractice() {
    if (!newPracticeName.trim() || !newPracticeCat) return;
    const practice: Practice = {
      id: `practice-${Date.now()}`,
      name: newPracticeName.trim(),
      icon: newPracticeIcon,
      categoryId: newPracticeCat,
      priority: newPracticePriority,
      skipThreshold: newPracticeThreshold,
      modes: newPracticeModes,
      createdAt: new Date().toISOString(),
    };
    setPractices([...practices, practice]);
    setNewPracticeName('');
    setNewPracticeIcon('CircleDot');
    setNewPracticePriority(0);
    setNewPracticeThreshold(3);
    setNewPracticeModes(['deep', 'busy', 'fallback']);
  }

  function togglePracticeMode(mode: string) {
    setNewPracticeModes((prev) =>
      prev.includes(mode) ? prev.filter((m) => m !== mode) : [...prev, mode]
    );
  }

  const slideVariants = {
    enter: { x: direction > 0 ? 200 : -200, opacity: 0 },
    center: { x: 0, opacity: 1 },
    exit: { x: direction > 0 ? -200 : 200, opacity: 0 },
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-5">
        <button
          onClick={handleBack}
          className="flex items-center gap-2 text-text-muted hover:text-text-secondary transition-colors cursor-pointer"
        >
          <ArrowLeft size={18} />
          <span className="text-sm">Back</span>
        </button>
        <StepIndicator currentStep={step} totalSteps={TOTAL_STEPS} />
        <div className="w-16" />
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col lg:flex-row gap-8 px-6 pb-24 max-w-5xl mx-auto w-full">
        {/* Main panel */}
        <div className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              {step === 0 && (
                <StepDuration
                  selected={selectedDuration}
                  onSelect={setSelectedDuration}
                  customDuration={customDuration}
                  onCustomChange={setCustomDuration}
                />
              )}
              {step === 1 && <StepModes />}
              {step === 2 && (
                <StepCategories
                  categories={categories}
                  onRemove={removeCategory}
                  newName={newCatName}
                  onNameChange={setNewCatName}
                  newIcon={newCatIcon}
                  onIconChange={setNewCatIcon}
                  onAdd={addCategory}
                />
              )}
              {step === 3 && (
                <StepPractices
                  categories={categories}
                  practices={practices}
                  onRemove={(id) => setPractices(practices.filter((p) => p.id !== id))}
                  newName={newPracticeName}
                  onNameChange={setNewPracticeName}
                  newIcon={newPracticeIcon}
                  onIconChange={setNewPracticeIcon}
                  newCat={newPracticeCat}
                  onCatChange={setNewPracticeCat}
                  newPriority={newPracticePriority}
                  onPriorityChange={setNewPracticePriority}
                  newThreshold={newPracticeThreshold}
                  onThresholdChange={setNewPracticeThreshold}
                  newModes={newPracticeModes}
                  onToggleMode={togglePracticeMode}
                  onAdd={addPractice}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Tip panel */}
        <div className="lg:w-72 shrink-0">
          <AnimatePresence mode="wait">
            <motion.div key={step}>
              <PhilosophicalTip text={tips[step].text} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-bg-primary/80 backdrop-blur-xl border-t border-border/50 px-6 py-4">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <p className="text-text-muted text-xs">
            Step {step + 1} of {TOTAL_STEPS}
          </p>
          <button
            onClick={handleNext}
            disabled={step === 3 && practices.length === 0}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-accent-blue/10 text-accent-blue hover:bg-accent-blue/20 transition-all duration-200 text-sm font-medium disabled:opacity-30 cursor-pointer"
          >
            {step === TOTAL_STEPS - 1 ? (
              <>
                <Sparkles size={16} />
                Begin Journey
              </>
            ) : (
              <>
                Continue
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Step Components ────────────────────────────────────────────

function StepDuration({
  selected,
  onSelect,
  customDuration,
  onCustomChange,
}: {
  selected: number;
  onSelect: (n: number) => void;
  customDuration: string;
  onCustomChange: (s: string) => void;
}) {
  return (
    <div>
      <h2 className="text-2xl font-light text-text-primary mb-2">Choose your challenge</h2>
      <p className="text-text-secondary text-sm mb-8">
        How long would you like to maintain this system?
      </p>

      <div className="grid grid-cols-2 gap-3 mb-6">
        {durationOptions.map((opt) => (
          <motion.button
            key={opt.value}
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              onSelect(opt.value);
              onCustomChange('');
            }}
            className={`p-4 rounded-xl border text-left transition-all duration-200 ${selected === opt.value && !customDuration
              ? 'border-accent-blue/40 bg-accent-blue/5'
              : 'border-border hover:border-border-light bg-bg-secondary cursor-pointer'
              }`}
          >
            <span className="text-text-primary text-lg font-light block">{opt.label}</span>
            <span className="text-text-muted text-xs">{opt.desc}</span>
          </motion.button>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <span className="text-text-muted text-sm">Or custom:</span>
        <input
          type="number"
          min="7"
          max="1000"
          value={customDuration}
          onChange={(e) => {
            onCustomChange(e.target.value);
            if (e.target.value) onSelect(parseInt(e.target.value) || 30);
          }}
          placeholder="e.g., 45"
          className="w-24 px-3 py-2 rounded-lg bg-bg-tertiary border border-border text-text-primary text-sm placeholder:text-text-muted focus:outline-none focus:border-accent-blue/50"
        />
        <span className="text-text-muted text-sm">days</span>
      </div>
    </div>
  );
}

function StepModes() {
  const modes = useSystemStore((s) => s.modes);

  return (
    <div>
      <h2 className="text-2xl font-light text-text-primary mb-2">Modes of life</h2>
      <p className="text-text-secondary text-sm mb-8">
        Your system adapts to your life phase. Three modes are pre-configured for you.
      </p>

      <div className="space-y-4">
        {modes.map((mode, i) => {
          const colors = ['border-accent-blue/30 bg-accent-blue/5', 'border-accent-amber/30 bg-accent-amber/5', 'border-accent-green/30 bg-accent-green/5'];
          const dotColors = ['bg-accent-blue', 'bg-accent-amber', 'bg-accent-green'];

          return (
            <motion.div
              key={mode.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`p-5 rounded-xl border ${colors[i]}`}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className={`w-2 h-2 rounded-full ${dotColors[i]}`} />
                <h3 className="text-text-primary text-sm font-medium">{mode.name}</h3>
              </div>
              <p className="text-text-secondary text-sm mb-2">{mode.description}</p>
              <p className="text-text-muted text-xs italic">"{mode.tip}"</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function StepCategories({
  categories,
  onRemove,
  newName,
  onNameChange,
  newIcon,
  onIconChange,
  onAdd,
}: {
  categories: Category[];
  onRemove: (id: string) => void;
  newName: string;
  onNameChange: (s: string) => void;
  newIcon: string;
  onIconChange: (s: string) => void;
  onAdd: () => void;
}) {
  return (
    <div>
      <h2 className="text-2xl font-light text-text-primary mb-2">Your categories</h2>
      <p className="text-text-secondary text-sm mb-8">
        Dimensions of your identity. Add or remove as needed.
      </p>

      <div className="space-y-3 mb-6">
        {categories.map((cat) => {
          const Icon = getIconComponent(cat.icon);
          return (
            <motion.div
              key={cat.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex items-center justify-between p-4 rounded-xl bg-bg-secondary border border-border"
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${cat.color}15` }}
                >
                  <Icon size={18} style={{ color: cat.color }} />
                </div>
                <span className="text-text-primary text-sm">{cat.name}</span>
              </div>
              <button
                onClick={() => onRemove(cat.id)}
                className="text-text-muted hover:text-text-secondary transition-colors p-1"
              >
                <X size={16} />
              </button>
            </motion.div>
          );
        })}
      </div>

      <div className="flex items-center gap-3">
        <IconPicker selectedIcon={newIcon} onSelect={onIconChange} />
        <input
          type="text"
          value={newName}
          onChange={(e) => onNameChange(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && onAdd()}
          placeholder="New category name"
          className="flex-1 px-3 py-2 rounded-lg bg-bg-tertiary border border-border text-text-primary text-sm placeholder:text-text-muted focus:outline-none focus:border-accent-blue/50"
        />
        <button
          onClick={onAdd}
          disabled={!newName.trim()}
          className="p-2 rounded-lg bg-accent-blue/10 text-accent-blue hover:bg-accent-blue/20 transition-colors disabled:opacity-30"
        >
          <Plus size={18} />
        </button>
      </div>
    </div>
  );
}

function StepPractices({
  categories,
  practices,
  onRemove,
  newName,
  onNameChange,
  newIcon,
  onIconChange,
  newCat,
  onCatChange,
  newPriority,
  onPriorityChange,
  newThreshold,
  onThresholdChange,
  newModes,
  onToggleMode,
  onAdd,
}: {
  categories: Category[];
  practices: Practice[];
  onRemove: (id: string) => void;
  newName: string;
  onNameChange: (s: string) => void;
  newIcon: string;
  onIconChange: (s: string) => void;
  newCat: string;
  onCatChange: (s: string) => void;
  newPriority: number;
  onPriorityChange: (n: number) => void;
  newThreshold: number;
  onThresholdChange: (n: number) => void;
  newModes: string[];
  onToggleMode: (s: string) => void;
  onAdd: () => void;
}) {
  const sortedByCategory = categories.map((cat) => ({
    category: cat,
    practices: practices.filter((p) => p.categoryId === cat.id),
  }));

  return (
    <div>
      <h2 className="text-2xl font-light text-text-primary mb-2">Your practices</h2>
      <p className="text-text-secondary text-sm mb-8">
        Add practices under each category. Even 5 minutes counts as completion.
      </p>

      {/* Existing practices */}
      <div className="space-y-6 mb-8">
        {sortedByCategory
          .filter((g) => g.practices.length > 0)
          .map(({ category, practices: catPractices }) => (
            <div key={category.id}>
              <h3 className="text-text-muted text-xs uppercase tracking-wider mb-3">
                {category.name}
              </h3>
              <div className="space-y-2">
                {catPractices.map((p) => {
                  const Icon = getIconComponent(p.icon);
                  return (
                    <motion.div
                      key={p.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center justify-between p-3 rounded-lg bg-bg-secondary border border-border"
                    >
                      <div className="flex items-center gap-3">
                        <Icon size={16} style={{ color: category.color }} />
                        <span className="text-text-primary text-sm">{p.name}</span>
                        <span className="text-text-muted text-xs">
                          P:{p.priority} S:{p.skipThreshold}
                        </span>
                        <div className="flex gap-1">
                          {p.modes.map((m) => (
                            <span key={m} className="text-[10px] px-1.5 py-0.5 rounded bg-bg-tertiary text-text-muted">
                              {m[0].toUpperCase()}
                            </span>
                          ))}
                        </div>
                      </div>
                      <button
                        onClick={() => onRemove(p.id)}
                        className="text-text-muted hover:text-text-secondary transition-colors p-1"
                      >
                        <X size={14} />
                      </button>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}
      </div>

      {/* Add practice form */}
      <div className="p-5 rounded-xl bg-bg-secondary border border-border space-y-4">
        <h4 className="text-text-secondary text-xs uppercase tracking-wider">Add a practice</h4>

        <div className="flex gap-3">
          <IconPicker selectedIcon={newIcon} onSelect={onIconChange} />
          <input
            type="text"
            value={newName}
            onChange={(e) => onNameChange(e.target.value)}
            placeholder="Practice name"
            className="flex-1 px-3 py-2 rounded-lg bg-bg-tertiary border border-border text-text-primary text-sm placeholder:text-text-muted focus:outline-none focus:border-accent-blue/50"
          />
        </div>

        <div className="flex gap-3">
          <select
            value={newCat}
            onChange={(e) => onCatChange(e.target.value)}
            className="flex-1 px-3 py-2 rounded-lg bg-bg-tertiary border border-border text-text-primary text-sm focus:outline-none focus:border-accent-blue/50"
          >
            <option value="">Select category</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex gap-4">
          <div className="flex-1">
            <label className="text-text-muted text-xs block mb-1">Priority</label>
            <input
              type="number"
              value={newPriority}
              onChange={(e) => onPriorityChange(parseInt(e.target.value) || 0)}
              className="w-full px-3 py-2 rounded-lg bg-bg-tertiary border border-border text-text-primary text-sm focus:outline-none focus:border-accent-blue/50"
            />
          </div>
          <div className="flex-1">
            <label className="text-text-muted text-xs block mb-1">Skip threshold</label>
            <input
              type="number"
              min="1"
              value={newThreshold}
              onChange={(e) => onThresholdChange(parseInt(e.target.value) || 1)}
              className="w-full px-3 py-2 rounded-lg bg-bg-tertiary border border-border text-text-primary text-sm focus:outline-none focus:border-accent-blue/50"
            />
          </div>
        </div>

        <div>
          <label className="text-text-muted text-xs block mb-2">Active in modes</label>
          <div className="flex gap-2">
            {[
              { id: 'deep', label: 'Deep' },
              { id: 'busy', label: 'Busy' },
              { id: 'fallback', label: 'Fallback' },
            ].map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => onToggleMode(mode.id)}
                className={`px-3 py-1.5 rounded-lg text-xs transition-colors ${newModes.includes(mode.id)
                  ? 'bg-accent-blue/15 text-accent-blue border border-accent-blue/30'
                  : 'bg-bg-tertiary text-text-muted border border-border'
                  }`}
              >
                {newModes.includes(mode.id) && <Check size={12} className="inline mr-1" />}
                {mode.label}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={onAdd}
          disabled={!newName.trim() || !newCat}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-accent-blue/10 text-accent-blue hover:bg-accent-blue/20 transition-colors text-sm disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <Plus size={16} />
          Add Practice
        </button>
      </div>
    </div>
  );
}
