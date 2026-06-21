import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BarChart3,
  TrendingUp,
  Thermometer,
  Droplets,
  Navigation,
  Activity,
  Globe,
  Eye,
  X,
  Maximize2,
  Minimize2,
  ArrowUp,
  ArrowDown,
  Minus,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

interface OceanInsightsDashboardProps {
  isVisible: boolean;
  onClose: () => void;
  selectedRegion: string | null;
}

interface Insight {
  id: string;
  title: string;
  description: string;
  value: string;
  change: number;
  trend: 'up' | 'down' | 'stable';
  confidence: number;
  category: 'temperature' | 'salinity' | 'current' | 'anomaly';
  severity: 'low' | 'medium' | 'high' | 'critical';
  icon: React.ElementType;
}

const demoInsights: Insight[] = [
  {
    id: 'temp-anomaly',
    title: 'Temperature anomaly',
    description: '2.3°C increase over 7-day average in the upper mixed layer.',
    value: '+2.3°C',
    change: 15.2,
    trend: 'up',
    confidence: 87,
    category: 'temperature',
    severity: 'medium',
    icon: Thermometer,
  },
  {
    id: 'salinity-gradient',
    title: 'Salinity gradient shift',
    description: 'Strong gradient indicating potential upwelling activity.',
    value: '0.8 PSU/km',
    change: -8.1,
    trend: 'down',
    confidence: 94,
    category: 'salinity',
    severity: 'low',
    icon: Droplets,
  },
  {
    id: 'current-acceleration',
    title: 'Current acceleration',
    description: 'Velocity increased 23% in 48h — likely weather system influence.',
    value: '1.8 m/s',
    change: 23.4,
    trend: 'up',
    confidence: 91,
    category: 'current',
    severity: 'high',
    icon: Navigation,
  },
  {
    id: 'eddy-formation',
    title: 'Mesoscale eddy',
    description: 'Anticyclonic eddy forming northwest of current position.',
    value: '~150 km',
    change: 0,
    trend: 'stable',
    confidence: 78,
    category: 'anomaly',
    severity: 'medium',
    icon: Activity,
  },
  {
    id: 'float-behavior',
    title: 'Float irregular dive pattern',
    description: 'ARGO_0234 showing atypical profiles — possible equipment drift.',
    value: '15 m',
    change: -12.3,
    trend: 'down',
    confidence: 82,
    category: 'anomaly',
    severity: 'critical',
    icon: Activity,
  },
];

const categories = [
  { id: 'all', label: 'All' },
  { id: 'temperature', label: 'Temperature' },
  { id: 'salinity', label: 'Salinity' },
  { id: 'current', label: 'Currents' },
  { id: 'anomaly', label: 'Anomalies' },
];

const severityStyles: Record<string, string> = {
  low: 'text-success border-success/30 bg-success/5',
  medium: 'text-warning border-warning/30 bg-warning/5',
  high: 'text-warning border-warning/30 bg-warning/5',
  critical: 'text-destructive border-destructive/30 bg-destructive/5',
};

function TrendIcon({ trend }: { trend: string }) {
  if (trend === 'up') return <ArrowUp className="h-3.5 w-3.5 text-success" />;
  if (trend === 'down') return <ArrowDown className="h-3.5 w-3.5 text-danger" />;
  return <Minus className="h-3.5 w-3.5 text-muted-foreground" />;
}

export default function OceanInsightsDashboard({ isVisible, onClose, selectedRegion }: OceanInsightsDashboardProps) {
  const [isMaximized, setIsMaximized] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [insights, setInsights] = useState<Insight[]>(demoInsights);

  useEffect(() => {
    if (isVisible) setInsights(demoInsights);
  }, [isVisible, selectedRegion]);

  const filteredInsights =
    activeCategory === 'all'
      ? insights
      : insights.filter((i) => i.category === activeCategory);

  if (!isVisible) return null;

  const regionLabel = selectedRegion
    ? selectedRegion.replace(/-/g, ' ')
    : 'Global';

  return (
    <AnimatePresence>
      <motion.div
        className={cn(
          'fixed z-40',
          isMaximized
            ? 'inset-x-4 top-[4.5rem] bottom-4'
            : 'top-[4.5rem] left-1/2 -translate-x-1/2 w-[min(960px,92vw)] h-[min(640px,78vh)]'
        )}
        initial={{ opacity: 0, y: 12, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.99 }}
        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="glass-panel flex h-full flex-col overflow-hidden rounded-xl">
          <div className="panel-header shrink-0">
            <div>
              <p className="eyebrow">Insights</p>
              <p className="panel-title mt-0.5 capitalize">{regionLabel} analysis</p>
            </div>
            <div className="flex items-center gap-1">
              <Button onClick={() => setIsMaximized(!isMaximized)} variant="ghost" size="sm" className="h-8 w-8 p-0">
                {isMaximized ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
              </Button>
              <Button onClick={onClose} variant="ghost" size="sm" className="h-8 w-8 p-0">
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="flex gap-1 border-b border-border/40 px-4 pb-3 shrink-0 overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  'rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors',
                  activeCategory === cat.id ? 'bg-muted text-foreground' : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="grid flex-1 min-h-0 grid-cols-1 lg:grid-cols-3">
            <div className="lg:col-span-2 overflow-y-auto scrollbar-refined p-4 space-y-2.5">
              <div className="flex items-center justify-between mb-1">
                <p className="text-sm font-medium">{filteredInsights.length} active insights</p>
                <span className="eyebrow">Real-time</span>
              </div>

              {filteredInsights.map((insight) => {
                const Icon = insight.icon;
                return (
                  <div key={insight.id} className="metric-card">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div className="flex items-start gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border/50 bg-muted/30">
                          <Icon className="h-4 w-4 text-muted-foreground" strokeWidth={1.75} />
                        </div>
                        <div>
                          <p className="text-sm font-medium">{insight.title}</p>
                          <span className={cn('mt-1 inline-block rounded border px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide', severityStyles[insight.severity])}>
                            {insight.severity}
                          </span>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-mono-data text-sm font-medium flex items-center justify-end gap-1.5">
                          {insight.value}
                          <TrendIcon trend={insight.trend} />
                        </p>
                        <p className={cn('text-xs font-mono-data mt-0.5', insight.change > 0 ? 'text-success' : insight.change < 0 ? 'text-danger' : 'text-muted-foreground')}>
                          {insight.change > 0 ? '+' : ''}{insight.change.toFixed(1)}%
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{insight.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 flex-1 max-w-[200px]">
                        <span className="text-[10px] text-muted-foreground">Confidence</span>
                        <Progress value={insight.confidence} className="h-0.5 flex-1" />
                        <span className="font-mono-data text-[10px]">{insight.confidence}%</span>
                      </div>
                      <Button size="sm" variant="outline" className="h-7 text-xs">
                        <Eye className="mr-1 h-3 w-3" /> Investigate
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="border-t lg:border-t-0 lg:border-l border-border/40 bg-muted/10 p-4 overflow-y-auto scrollbar-refined">
              <p className="text-sm font-medium mb-4">Summary</p>

              <div className="metric-card mb-3">
                <p className="stat-label mb-2">Severity distribution</p>
                <div className="space-y-2">
                  {[
                    { level: 'Critical', count: 1, color: 'bg-destructive' },
                    { level: 'High', count: 1, color: 'bg-warning' },
                    { level: 'Medium', count: 2, color: 'bg-warning/60' },
                    { level: 'Low', count: 1, color: 'bg-success' },
                  ].map((item) => (
                    <div key={item.level} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <span className={cn('h-1.5 w-1.5 rounded-full', item.color)} />
                        <span className="text-muted-foreground">{item.level}</span>
                      </div>
                      <span className="font-mono-data text-xs">{item.count}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="metric-card text-center mb-3">
                <p className="stat-label mb-2">Regional health</p>
                <p className="stat-value">8.7</p>
                <Progress value={87} className="h-0.5 my-2" />
                <p className="text-xs text-muted-foreground">Good overall conditions</p>
              </div>

              <div className="space-y-1.5">
                <Button variant="outline" size="sm" className="w-full h-8 text-xs justify-start">
                  <BarChart3 className="mr-2 h-3.5 w-3.5" /> Generate report
                </Button>
                <Button variant="outline" size="sm" className="w-full h-8 text-xs justify-start">
                  <Globe className="mr-2 h-3.5 w-3.5" /> Compare regions
                </Button>
                <Button variant="outline" size="sm" className="w-full h-8 text-xs justify-start">
                  <TrendingUp className="mr-2 h-3.5 w-3.5" /> Forecast trends
                </Button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
