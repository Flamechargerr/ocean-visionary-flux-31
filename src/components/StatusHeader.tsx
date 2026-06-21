import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Waves, Map, BarChart3, Info } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavItem {
  id: string;
  label: string;
  icon: React.ElementType;
}

interface StatusHeaderProps {
  className?: string;
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const navItems: NavItem[] = [
  { id: 'explore', label: 'Explore', icon: Map },
  { id: 'data', label: 'Data', icon: BarChart3 },
  { id: 'about', label: 'About', icon: Info },
];

export default function StatusHeader({
  className,
  activeSection,
  onSectionChange,
}: StatusHeaderProps) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.header
      className={cn('fixed top-0 left-0 right-0 z-50', className)}
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-[1600px] items-center justify-between gap-6 px-5">
          {/* Brand */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border/60 bg-muted/30">
              <Waves className="h-4 w-4 text-primary" strokeWidth={1.75} />
            </div>
            <div className="min-w-0">
              <h1 className="text-sm font-semibold tracking-tight leading-none">OceanScope</h1>
              <p className="eyebrow mt-1 hidden sm:block">Ocean intelligence platform</p>
            </div>
          </div>

          {/* Mobile nav */}
          <nav className="flex md:hidden items-center gap-0.5" aria-label="Main">
            {navItems.map((item) => {
              const isActive = activeSection === item.id || (activeSection === 'home' && item.id === 'explore');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSectionChange(item.id)}
                  className={cn(
                    'rounded-md px-2 py-1 text-xs font-medium transition-colors',
                    isActive ? 'bg-muted text-foreground' : 'text-muted-foreground'
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id || (activeSection === 'home' && item.id === 'explore');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSectionChange(item.id)}
                  className={cn('nav-tab', isActive && 'nav-tab--active')}
                >
                  <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Status */}
          <div className="flex items-center gap-4 shrink-0">
            <div className="hidden lg:flex items-center gap-2 text-xs text-muted-foreground">
              <span className="status-dot status-dot--live" />
              <span>Network operational</span>
            </div>
            <div className="hidden sm:block h-4 w-px bg-border/60" aria-hidden />
            <time
              className="font-mono-data text-xs text-muted-foreground tabular-nums"
              dateTime={currentTime.toISOString()}
            >
              {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              <span className="hidden sm:inline text-muted-foreground/60 ml-1.5">UTC</span>
            </time>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
