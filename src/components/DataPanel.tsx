import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Thermometer, Droplets, Navigation, X, Download, Share2, ArrowUp, ArrowDown, Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface DataPoint {
  id: string;
  name: string;
  value: number;
  unit: string;
  trend: 'up' | 'down' | 'stable';
  icon: React.ElementType;
}

interface DataPanelProps {
  selectedRegion: string | null;
  onClose: () => void;
  className?: string;
}

const demoData: DataPoint[] = [
  { id: 'temperature', name: 'Sea Surface Temp', value: 28.5, unit: '°C', trend: 'up', icon: Thermometer },
  { id: 'salinity', name: 'Salinity', value: 35.2, unit: 'PSU', trend: 'stable', icon: Droplets },
  { id: 'current', name: 'Current Speed', value: 1.8, unit: 'm/s', trend: 'down', icon: Navigation },
];

function TrendIndicator({ trend }: { trend: string }) {
  if (trend === 'up') return <ArrowUp className="h-3.5 w-3.5 text-success" strokeWidth={2} />;
  if (trend === 'down') return <ArrowDown className="h-3.5 w-3.5 text-danger" strokeWidth={2} />;
  return <Minus className="h-3.5 w-3.5 text-muted-foreground" strokeWidth={2} />;
}

export default function DataPanel({ selectedRegion, onClose, className }: DataPanelProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'argo', label: 'ARGO' },
    { id: 'historical', label: 'History' },
  ];

  if (!selectedRegion) return null;

  const regionName = selectedRegion.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase());

  return (
    <AnimatePresence>
      <motion.aside
        className={cn('fixed top-[4.5rem] right-5 z-40 w-80 max-h-[calc(100vh-6rem)]', className)}
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 16 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="glass-panel flex flex-col overflow-hidden rounded-xl">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Region</p>
              <p className="panel-title mt-0.5">{regionName}</p>
            </div>
            <Button onClick={onClose} variant="ghost" size="sm" className="h-8 w-8 p-0">
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex gap-1 border-b border-border/40 px-4 pb-3">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'rounded-md px-2.5 py-1 text-xs font-medium transition-colors',
                  activeTab === tab.id
                    ? 'bg-muted text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto scrollbar-refined p-4 space-y-2.5">
            <AnimatePresence mode="wait">
              {activeTab === 'overview' && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-2.5"
                >
                  {demoData.map((point) => {
                    const Icon = point.icon;
                    return (
                      <div key={point.id} className="metric-card">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-3">
                            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border/50 bg-muted/30">
                              <Icon className="h-3.5 w-3.5 text-muted-foreground" strokeWidth={1.75} />
                            </div>
                            <div>
                              <p className="stat-label">{point.name}</p>
                              <p className="stat-value mt-1">
                                {point.value}
                                <span className="ml-1 text-sm font-normal text-muted-foreground">{point.unit}</span>
                              </p>
                            </div>
                          </div>
                          <TrendIndicator trend={point.trend} />
                        </div>
                      </div>
                    );
                  })}
                </motion.div>
              )}

              {activeTab === 'argo' && (
                <motion.div key="argo" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <p className="eyebrow mb-3">Active floats</p>
                  <div className="grid grid-cols-2 gap-2">
                    {[5901, 5902, 5903, 5904].map((id) => (
                      <div key={id} className="metric-card text-center">
                        <div className="mx-auto mb-2 h-2 w-2 rounded-full bg-success" />
                        <p className="font-mono-data text-xs font-medium">ARGO_{id}</p>
                        <p className="stat-label mt-0.5">Operational</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === 'historical' && (
                <motion.div key="historical" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <p className="eyebrow mb-3">30-day change</p>
                  <div className="space-y-3">
                    {demoData.map((data) => (
                      <div key={data.id} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-muted-foreground">{data.name}</span>
                          <span className={cn(
                            'font-mono-data',
                            data.trend === 'up' ? 'text-success' : data.trend === 'down' ? 'text-danger' : 'text-muted-foreground'
                          )}>
                            {data.trend === 'up' ? '+' : data.trend === 'down' ? '−' : ''}
                            {(Math.random() * 8 + 1).toFixed(1)}%
                          </span>
                        </div>
                        <div className="h-1 overflow-hidden rounded-full bg-muted">
                          <div
                            className="h-full rounded-full bg-primary/50"
                            style={{ width: `${Math.min(100, data.value * 3)}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="flex gap-2 border-t border-border/40 p-3">
            <Button variant="outline" size="sm" className="h-8 flex-1 text-xs">
              <Download className="mr-1.5 h-3.5 w-3.5" />
              Export
            </Button>
            <Button variant="outline" size="sm" className="h-8 flex-1 text-xs">
              <Share2 className="mr-1.5 h-3.5 w-3.5" />
              Share
            </Button>
          </div>
        </div>
      </motion.aside>
    </AnimatePresence>
  );
}
