import React from 'react';
import { motion } from 'framer-motion';
import { Home, Map, BarChart3, Settings, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface NavigationItem {
  id: string;
  icon: React.ElementType;
  label: string;
  active?: boolean;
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
      className={`fixed top-8 left-8 z-50 ${className}`}
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
    >
      <div className="glass-panel rounded-2xl p-2">
        <div className="flex flex-col gap-2">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Button
                  onClick={() => onSectionChange(item.id)}
                  className={`relative w-12 h-12 p-0 rounded-xl transition-all duration-300 group ${
                    isActive
                      ? 'bg-primary text-primary-foreground shadow-glow'
                      : 'bg-transparent hover:bg-primary/20'
                  }`}
                >
                  <Icon className={`w-5 h-5 transition-transform duration-200 ${
                    isActive ? 'scale-110' : 'group-hover:scale-110'
                  }`} />
                  
                  {/* Active indicator */}
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute inset-0 bg-primary/20 rounded-xl"
                      initial={false}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  
                  {/* Tooltip */}
                  <motion.div
                    className="absolute left-16 top-1/2 transform -translate-y-1/2 px-3 py-1 bg-card/90 backdrop-blur-sm rounded-lg text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"
                    initial={{ scale: 0.8 }}
                    whileHover={{ scale: 1 }}
                  >
                    {item.label}
                    <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1 w-2 h-2 bg-card/90 rotate-45" />
                  </motion.div>
                </Button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.nav>
  );
}