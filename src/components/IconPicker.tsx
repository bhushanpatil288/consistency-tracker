import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Brain, Heart, Briefcase, BookOpen, Sun, Moon, Star, Zap,
  Flame, Droplets, Wind, Cloud, Mountain, Waves, TreePine,
  Music, Palette, Camera, PenLine, Dumbbell, Bike, Coffee,
  Monitor, Mail, GraduationCap, Target, Trophy, Shield,
  Compass, Anchor, Feather, Gem, Footprints, Eye, Smile,
  Leaf, Sparkles, CircleDot, Hexagon, Diamond,
} from 'lucide-react';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const iconMap: Record<string, React.ComponentType<any>> = {
  Brain, Heart, Briefcase, BookOpen, Sun, Moon, Star, Zap,
  Flame, Droplets, Wind, Cloud, Mountain, Waves, TreePine,
  Music, Palette, Camera, PenLine, Dumbbell, Bike, Coffee,
  Monitor, Mail, GraduationCap, Target, Trophy, Shield,
  Compass, Anchor, Feather, Gem, Footprints, Eye, Smile,
  Leaf, Sparkles, CircleDot, Hexagon, Diamond,
};

export const iconNames = Object.keys(iconMap);

interface IconPickerProps {
  selectedIcon: string;
  onSelect: (name: string) => void;
}

export function getIconComponent(name: string) {
  return iconMap[name] || CircleDot;
}

export default function IconPicker({ selectedIcon, onSelect }: IconPickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');

  const filteredIcons = useMemo(
    () =>
      iconNames.filter((name) =>
        name.toLowerCase().includes(search.toLowerCase())
      ),
    [search]
  );

  const SelectedIconComponent = getIconComponent(selectedIcon);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-bg-tertiary border border-border hover:border-border-light transition-colors"
      >
        <SelectedIconComponent size={18} className="text-text-secondary" />
        {/* <span className="text-text-secondary text-sm"></span> */}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute z-50 top-full mt-2 left-0 w-72 bg-bg-secondary border border-border rounded-xl shadow-2xl p-3"
          >
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search icons..."
              className="w-full px-3 py-2 rounded-lg bg-bg-tertiary border border-border text-text-primary text-sm placeholder:text-text-muted focus:outline-none focus:border-accent-blue/50 mb-3"
              autoFocus
            />
            <div className="grid grid-cols-6 gap-1 max-h-48 overflow-y-auto">
              {filteredIcons.map((name) => {
                const Icon = iconMap[name];
                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => {
                      onSelect(name);
                      setIsOpen(false);
                      setSearch('');
                    }}
                    className={`p-2 rounded-lg flex justify-center items-center transition-colors ${selectedIcon === name
                      ? 'bg-accent-blue/20 text-accent-blue'
                      : 'hover:bg-bg-tertiary text-text-secondary'
                      }`}
                    title={name}
                  >
                    <Icon size={18} />
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
