import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Waves,
  BarChart3,
  Satellite,
  Activity,
  Clock,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface StatusHeaderProps {
  className?: string;
  onToggleAnalytics: () => void;
  showAnalytics: boolean;
}

export default function StatusHeader({ className, onToggleAnalytics, showAnalytics }: StatusHeaderProps) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 ${className}`}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="mx-4 mt-4 rounded-lg border border-border/50 bg-card/80 backdrop-blur-md px-5 py-3">
        <div className="flex items-center justify-between">
          {/* Brand */}
          <motion.div
            className="flex items-center gap-3"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.4 }}
          >
            <div className="w-9 h-9 rounded-lg bg-primary/15 flex items-center justify-center">
              <Waves className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-lg font-semibold tracking-tight">OceanScope</h1>
              <p className="text-xs text-muted-foreground">Ocean Data Visualization Platform</p>
            </div>
          </motion.div>

          {/* Center: Status */}
          <div className="hidden md:flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <Satellite className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground">Satellite data</span>
              <span className="text-foreground font-medium">Active</span>
            </div>
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground">ARGO network</span>
              <span className="text-foreground font-medium">Connected</span>
            </div>
          </div>

          {/* Right: Controls */}
          <motion.div
            className="flex items-center gap-3"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.4 }}
          >
            <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span className="font-mono">
                {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>

            <Button
              onClick={onToggleAnalytics}
              variant={showAnalytics ? 'default' : 'outline'}
              size="sm"
              className="h-8"
            >
              <BarChart3 className="w-4 h-4 mr-2" />
              Analytics
            </Button>
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
}
