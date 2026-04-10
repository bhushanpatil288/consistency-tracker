import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutDashboard, BarChart3, Sparkles } from 'lucide-react';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/insights', label: 'Insights', icon: BarChart3 },
];

export default function Navigation() {
  const location = useLocation();

  // Don't show nav on home/setup pages
  if (location.pathname === '/' || location.pathname === '/setup') {
    return null;
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-bg-secondary/80 backdrop-blur-xl border-t border-border/50">
      <div className="max-w-lg mx-auto flex items-center justify-around py-2 px-4">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className="relative flex flex-col items-center gap-1 py-2 px-6"
            >
              {isActive && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute -top-px left-2 right-2 h-0.5 rounded-full bg-accent-blue"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <Icon
                size={20}
                className={`transition-colors duration-200 ${
                  isActive ? 'text-accent-blue' : 'text-text-muted'
                }`}
              />
              <span
                className={`text-xs transition-colors duration-200 ${
                  isActive ? 'text-accent-blue' : 'text-text-muted'
                }`}
              >
                {item.label}
              </span>
            </NavLink>
          );
        })}
        <div className="flex flex-col items-center gap-1 py-2 px-6">
          <Sparkles size={20} className="text-text-muted/30" />
          <span className="text-xs text-text-muted/30">System</span>
        </div>
      </div>
    </nav>
  );
}
