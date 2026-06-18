import React from 'react';
import { motion } from 'framer-motion';
import { Home, Map, BarChart3, Settings, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface NavigationItem {
  id: string;
  icon: React.ElementType;
  label: string;
}

interface FloatingNavigationProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
  className?: string;
}

export default function FloatingNavigation({ activeSection, onSectionChange, className }: FloatingNavigationProps) {
  const navItems: NavigationItem[] = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'explore', icon: Map, label: 'Explore' },
    { id: 'data', icon: BarChart3, label: 'Data' },
    { id: 'settings', icon: Settings, label: 'Settings' },
    { id: 'about', icon: Info, label: 'About' },
  ];

  return (
    <motion.nav
      className={`fixed top-24 left-4 z-30 ${className}`}
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 0.4, duration: 0.5, ease: 'easeOut' }}
    >
      <div className="border border-border/50 bg-card/95 backdrop-blur-md rounded-lg p-1.5">
        <div className="flex flex-col gap-1">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.05 }}
              >
                <Button
                  onClick={() => onSectionChange(item.id)}
                  variant={isActive ? 'default' : 'ghost'}
                  size="sm"
                  className="relative w-10 h-10 p-0 rounded-md group"
                >
                  <Icon className={`w-4 h-4 transition-transform ${isActive ? 'scale-110' : 'group-hover:scale-105'}`} />

                  {/* Tooltip */}
                  <div className="absolute left-12 top-1/2 -translate-y-1/2 px-2 py-1 bg-popover border border-border/50 rounded-md text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                    {item.label}
                  </div>
                </Button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.nav>
  );
}
