import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Navigation2, MessageSquare, BarChart3 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PanelDockProps {
  showLiveData: boolean;
  showFloatManager: boolean;
  showAnalytics: boolean;
  onToggleLiveData: () => void;
  onToggleFloatManager: () => void;
  onToggleAnalytics: () => void;
  onToggleChat: () => void;
  isChatOpen: boolean;
}

interface DockItem {
  id: string;
  icon: React.ElementType;
  label: string;
  active: boolean;
  onClick: () => void;
}

export default function PanelDock({
  showLiveData,
  showFloatManager,
  showAnalytics,
  onToggleLiveData,
  onToggleFloatManager,
  onToggleAnalytics,
  onToggleChat,
  isChatOpen,
}: PanelDockProps) {
  const items: DockItem[] = [
    { id: 'analytics', icon: BarChart3, label: 'Analytics', active: showAnalytics, onClick: onToggleAnalytics },
    { id: 'live', icon: Activity, label: 'Live feed', active: showLiveData, onClick: onToggleLiveData },
    { id: 'floats', icon: Navigation2, label: 'ARGO floats', active: showFloatManager, onClick: onToggleFloatManager },
    { id: 'chat', icon: MessageSquare, label: 'Assistant', active: isChatOpen, onClick: onToggleChat },
  ];

  return (
    <motion.div
      className="fixed bottom-6 right-6 z-30"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="glass-panel flex items-center gap-0.5 rounded-xl p-1">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={item.onClick}
              className={cn('dock-btn group relative', item.active && 'dock-btn--active')}
              aria-label={item.label}
              aria-pressed={item.active}
            >
              <Icon className="w-4 h-4" strokeWidth={1.75} />
              <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-2 py-1 rounded-md bg-popover border border-border text-[11px] font-medium whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}
