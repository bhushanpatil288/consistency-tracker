# 🧠 Consistency System (Not a Todo App)

> A system for building identity through consistency — not productivity.

---

## 📸 Interface Preview

<div align="center">
  <img src="./public/assets/dashboard-dark.png" width="48%" alt="Dashboard (Dark Mode)" />
  <img src="./public/assets/dashboard-light.png" width="48%" alt="Dashboard (Light Mode)" />
  <br />
  <em><strong>Daily Dashboard:</strong> Track your practices in both Dark and Light modes. Features seamless theme switching, a supportive completion interface, and adaptive life modes (Deep, Busy, Fallback) without stress or streaks.</em>
</div>

<br />

<div align="center">
  <img src="./public/assets/insights-reflections.png" width="48%" alt="Insights - AI Reflections" />
  <img src="./public/assets/insights-patterns.png" width="48%" alt="Insights - Patterns & Charts" />
  <br />
  <em><strong>Journey Insights:</strong> Receive AI-like reflections that focus on identity-building rather than raw metrics, paired with Recharts-powered visualizations showing your consistency over time and category balance.</em>
</div>

---

## 🚀 Overview

This project is a **Consistency System**, designed to help users stay consistent in life across different conditions — whether they are in peak focus, busy with work, or going through difficult times.

Unlike traditional productivity tools, this is **NOT a todo app**.

There are:

- ❌ No deadlines
- ❌ No pressure
- ❌ No guilt

Instead:

- ✅ Progress is counted daily
- ✅ Even 5 minutes = a win
- ✅ Focus is on long-term identity building

---

## 🧭 Core Philosophy

> "Consistency over intensity."

This system is built on a simple belief:

- Doing **something small daily** is more powerful than doing nothing while waiting for perfection.
- Your identity is shaped by **showing up**, not by how much you do.

Each day counts as **1 unit of progress**, regardless of:

- 10 hours of work
- OR just 5 minutes

Both move you forward.

---

## 🧩 Key Features

### 1. 🏗️ Multi-Life Modes

Users can switch between different modes based on their life conditions:

- 🧠 **Deep Mode** → Full focus, all practices active
- 💼 **Busy Mode** → Work-heavy phase, reduced expectations
- 🌧️ **Fallback Mode** → Minimum effort during tough times

Each mode adapts expectations — so you **never break consistency**.

---

### 2. 🎯 Challenge-Based System

- Choose duration: **30 / 60 / 90 / 365 / Custom days**
- Progress = daily consistency
- Visual progress bar tracking your journey
- No over-optimization

---

### 3. 🧱 Custom Focus Categories

Default categories:

- 🧠 Mind
- 💪 Body
- 💼 Work
- 📚 Study

Plus **custom categories** with icon picker and color coding.

With **guided philosophical tips** explaining:

- Why each category matters
- How it impacts long-term growth

---

### 4. ✅ Practice System (With Identity Focus)

> We call them "practices", not "tasks" — because they shape identity.

- Add practices with **40+ custom icons** (Lucide icon library)
- Assign practices to specific modes
- Practices are not obligations — they are **recommendations**
- No red warnings or urgency signals

---

### 5. ⚖️ Priority System (Unique Mechanic)

Each practice has a dynamic priority value:

- Default → `0` (Neutral)
- Can go from `-∞` to `+∞`

**Effect:**

- Higher priority practices increase skip tolerance for others
- System balances itself automatically

---

### 6. ⏳ Skip Meter (Smart Reminder System)

Each practice has a **skip threshold**:

- Missing a day adds to the skip meter
- When threshold is reached → system gently recommends it
- Visual gradient bar shows skip progress

No punishment. Just awareness.

> "A gentle return might feel good ✦"

---

### 7. 🧘 No Pressure UI

- No red colors
- No urgency cues
- No stress triggers
- Soft blues, muted greens, gentle ambers

Everything is:

> "Recommended", not "Required"

---

### 8. 🌗 Light & Dark Mode

- Fully supported themes adaptive to user preference
- Smooth animated transition between modes
- Accessible contrast variations

---

### 9. 📊 Progress Visualization

Powered by **Recharts** with three chart types:

- **Area Chart** — Consistency over time
- **Radar Chart** — Category balance distribution
- **Bar Chart** — Power gained per category

Plus:

- JSON data export
- System reset for the next cycle

---

### 10. 🤖 AI Insights (Mock)

Pattern-based analysis of your journey:

- Most consistent category identification
- Mid-challenge dip detection
- Mode usage wisdom
- Identity maintenance recognition
- Total "power gained" calculation

Example insights:

> "You were most consistent in Mind — your focus is strong"
>
> "You navigated a quieter phase — that's natural"
>
> "You maintained your identity through different life phases"

---

## 🖥️ User Flow

1. **Home** → Minimal UI → **"Create System"** button
2. **Setup Wizard** (4 steps):
   - Select challenge duration (30 / 60 / 90 / 365 / Custom)
   - Review life modes (Deep / Busy / Fallback)
   - Configure categories (with icon picker)
   - Add practices (name, icon, priority, skip threshold, modes)
3. **Dashboard** → Daily consistency tracking with mode switcher
4. **Insights** → Charts, AI reflections, data export

---

## 🧪 Example (Original Text System)

This app is inspired by a **manual ASCII-based tracking system**, where:

- `*` = progress
- `!` = breakthrough
- `s` = skipped days
- `-p` = priority

Example:

```
***** ***** **!**
***** *!*** *****
```

Rules included:

- Balance weaker areas first
- Use priority to override balance
- Use skip thresholds as reminders

---

## 🧠 How This System Was Created

This system was not designed first — it **evolved**.

It started as a simple text-based tracker to solve a personal problem:

> "How do I stay consistent even when life is not perfect?"

### The Problem

- Traditional todo apps created pressure
- Missing tasks = guilt
- Busy or low-energy days broke momentum
- Perfectionism led to inconsistency

### The Experiment

A manual system was created using plain text:

- Track progress using symbols (`*`, `!`)
- Focus on **daily presence**, not output
- Add rules to balance areas of life
- Introduce priority and skip logic

### The Insight

Over time, a pattern emerged:

- Consistency improved when pressure was removed
- Even small actions kept identity alive
- Systems should adapt to life — not the other way around

### The Result

This project is the digital evolution of that system:

> A **life-adaptive consistency engine**

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| ⚛️ React 19 | UI framework |
| ⚡ Vite | Build tool & dev server |
| 🎨 Tailwind CSS v4 | Utility-first styling |
| 🔀 React Router | Client-side routing |
| 🧠 Zustand | State management with LocalStorage persistence |
| 📊 Recharts | Charts & data visualization |
| 🎭 Framer Motion | Smooth animations & transitions |
| 📅 date-fns | Date manipulation |
| 🎯 Lucide React | Icon library (40+ icons) |
| 💾 LocalStorage | Data persistence |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── IconPicker.tsx        # Icon selection grid with search
│   ├── ModeSwitcher.tsx      # Deep / Busy / Fallback toggle
│   ├── Navigation.tsx        # Bottom navigation bar
│   ├── PhilosophicalTip.tsx  # Motivational quote component
│   ├── PracticeCard.tsx      # Practice display with progress & skip meter
│   ├── ProgressBlocks.tsx    # Visual ●●●●○○ progress indicator
│   ├── SkipMeter.tsx         # Gradient skip threshold bar
│   ├── StepIndicator.tsx     # Setup wizard step dots
│   └── ThemeToggle.tsx       # Light/Dark mode switcher
├── pages/
│   ├── Home.tsx              # Onboarding / landing page
│   ├── Setup.tsx             # 4-step system creation wizard
│   ├── Dashboard.tsx         # Daily practices & mode switching
│   └── Insights.tsx          # Charts, AI reflections, export
├── store/
│   └── systemStore.ts        # Zustand store (state + actions + persistence)
├── utils/
│   ├── dates.ts              # Date helper functions
│   ├── insights.ts           # Mock AI insight generator
│   └── sampleData.ts         # Demo data for development
├── App.tsx                   # Routes & layout
├── main.tsx                  # Entry point with BrowserRouter
└── index.css                 # Design system & Tailwind theme
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/consistency-tracker.git
cd consistency-tracker

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be running at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📌 Future Ideas

- Adaptive AI recommendations (real API integration)
- Habit difficulty scaling
- Community-based anonymous insights
- Gamified but non-stressful progress
- Backend persistence & cloud sync
- Mobile app (React Native)

---

## ⚠️ Important Note

This is **NOT** for:

- Task completion addicts
- Productivity obsession
- Perfection tracking

This **IS** for:

- Long-term builders
- People rebuilding discipline
- Anyone who wants to **stay consistent no matter what**

---

## 🧭 Final Thought

> "You don't rise to your goals.
> You fall to your systems."

This project ensures:
**you never fall to zero again.**
