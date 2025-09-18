import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Waves, 
  Wifi, 
  Database, 
  Activity, 
  Globe, 
  Zap, 
  Shield, 
  Clock,
  Satellite,
  BarChart3 
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface StatusMetric {
  id: string;
  label: string;
  value: string;
  status: 'online' | 'warning' | 'offline';
  icon: React.ElementType;
  trend?: 'up' | 'down' | 'stable';
}

interface StatusHeaderProps {
  className?: string;
  onToggleAnalytics: () => void;
  showAnalytics: boolean;
}

export default function StatusHeader({ className, onToggleAnalytics, showAnalytics }: StatusHeaderProps) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [metrics, setMetrics] = useState<StatusMetric[]>([
    {
      id: 'network',
      label: 'Network',
      value: 'Online',
      status: 'online',
      icon: Wifi,
      trend: 'stable'
    },
    {
      id: 'database',
      label: 'Database',
      value: '2.1ms',
      status: 'online',
      icon: Database,
      trend: 'stable'
    },
    {
      id: 'floats',
      label: 'Active Floats',
      value: '4,089',
      status: 'online',
      icon: Activity,
      trend: 'up'
    },
    {
      id: 'regions',
      label: 'Regions',
      value: '47',
      status: 'online',
      icon: Globe,
      trend: 'stable'
    },
    {
      id: 'processing',
      label: 'Processing',
      value: '96.7%',
      status: 'online',
      icon: Zap,
      trend: 'up'
    },
    {
      id: 'security',
      label: 'Security',
      value: 'Secure',
      status: 'online',
      icon: Shield,
      trend: 'stable'
    }
  ]);

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Simulate real-time metric updates
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => prev.map(metric => {
        if (metric.id === 'floats') {
          const currentValue = parseInt(metric.value.replace(',', ''));
          const change = Math.floor(Math.random() * 10) - 5; // Random change between -5 and +5
          const newValue = Math.max(4000, currentValue + change);
          return {
            ...metric,
            value: newValue.toLocaleString(),
            trend: change > 0 ? 'up' : change < 0 ? 'down' : 'stable'
          };
        }
        if (metric.id === 'database') {
          const latency = (Math.random() * 3 + 1).toFixed(1);
          return {
            ...metric,
            value: `${latency}ms`,
            status: parseFloat(latency) > 2.5 ? 'warning' : 'online'
          };
        }
        if (metric.id === 'processing') {
          const percentage = (Math.random() * 5 + 94).toFixed(1);
          return {
            ...metric,
            value: `${percentage}%`,
            status: parseFloat(percentage) < 95 ? 'warning' : 'online'
          };
        }
        return metric;
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'text-green-400';
      case 'warning': return 'text-yellow-400';
      case 'offline': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const getStatusDot = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-400';
      case 'warning': return 'bg-yellow-400';
      case 'offline': return 'bg-red-400';
      default: return 'bg-gray-400';
    }
  };

  const getTrendIcon = (trend?: string) => {
    switch (trend) {
      case 'up': return '↗️';
      case 'down': return '↘️';
      default: return '→';
    }
  };

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 ${className}`}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="glass-panel mx-4 mt-4 rounded-2xl p-4">
        <div className="flex items-center justify-between">
          {/* Brand */}
          <motion.div
            className="flex items-center gap-3"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center shadow-glow">
              <Waves className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold holo-text">OceanScope</h1>
              <p className="text-xs text-muted-foreground">Advanced Ocean Data Platform • SIH 2025</p>
            </div>
          </motion.div>

          {/* System Status Metrics */}
          <div className="hidden lg:flex items-center gap-4">
            {metrics.map((metric, index) => {
              const Icon = metric.icon;
              return (
                <motion.div
                  key={metric.id}
                  className="flex items-center gap-2 px-3 py-2 glass-panel rounded-lg hover-lift"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                >
                  <Icon className={`w-4 h-4 ${getStatusColor(metric.status)}`} />
                  <div className="text-xs">
                    <div className="flex items-center gap-1">
                      <span className="text-muted-foreground">{metric.label}:</span>
                      <span className="font-semibold">{metric.value}</span>
                      {metric.trend && (
                        <span className="text-xs">{getTrendIcon(metric.trend)}</span>
                      )}
                    </div>
                  </div>
                  <div className={`w-2 h-2 rounded-full ${getStatusDot(metric.status)} ${
                    metric.status === 'online' ? 'animate-pulse' : ''
                  }`} />
                </motion.div>
              );
            })}
          </div>

          {/* Controls */}
          <motion.div
            className="flex items-center gap-3"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            {/* Live Time */}
            <div className="hidden md:block text-sm">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                <div>
                  <div className="font-mono font-semibold">
                    {currentTime.toLocaleTimeString([], { 
                      hour: '2-digit', 
                      minute: '2-digit',
                      second: '2-digit'
                    })}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {currentTime.toLocaleDateString()}
                  </div>
                </div>
              </div>
            </div>

            {/* Analytics Toggle */}
            <Button
              onClick={onToggleAnalytics}
              className={`btn-morph ${showAnalytics ? 'bg-primary text-primary-foreground' : ''}`}
            >
              <BarChart3 className="w-4 h-4 mr-2" />
              Analytics
            </Button>

            {/* Live Status */}
            <Badge variant="outline" className="glass-panel">
              <div className="flex items-center gap-2">
                <Satellite className="w-3 h-3 text-green-400 animate-pulse" />
                <span className="font-semibold">LIVE</span>
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              </div>
            </Badge>
          </motion.div>
        </div>

        {/* Mobile Status Bar */}
        <motion.div
          className="lg:hidden mt-4 pt-4 border-t border-border/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <div className="grid grid-cols-3 gap-3">
            {metrics.slice(0, 6).map((metric) => {
              const Icon = metric.icon;
              return (
                <div key={metric.id} className="flex items-center gap-2 text-xs">
                  <div className={`w-2 h-2 rounded-full ${getStatusDot(metric.status)}`} />
                  <Icon className={`w-3 h-3 ${getStatusColor(metric.status)}`} />
                  <span className="text-muted-foreground">{metric.label}</span>
                  <span className="font-semibold">{metric.value}</span>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Global Status Banner */}
        <motion.div
          className="mt-4 pt-4 border-t border-border/50 flex items-center justify-between"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
              <span className="text-green-400 font-semibold">All Systems Operational</span>
            </div>
            <div className="text-muted-foreground">•</div>
            <div className="text-muted-foreground">
              Ocean data streaming from 47 regions worldwide
            </div>
          </div>
          
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Activity className="w-3 h-3" />
            <span>Next system check in 4h 23m</span>
          </div>
        </motion.div>
      </div>
    </motion.header>
  );
}