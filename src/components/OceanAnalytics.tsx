import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart3, TrendingUp, TrendingDown, Minus, ArrowUp, ArrowDown } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

interface RegionData {
  id: string;
  name: string;
  floats: number;
  avgTemp: number;
  avgSalinity: number;
  status: 'normal' | 'warning' | 'critical';
  trend: 'up' | 'down' | 'stable';
  coverage: number;
}

interface OceanAnalyticsProps {
  className?: string;
  isVisible: boolean;
}

const regions: RegionData[] = [
  { id: 'arabian-sea', name: 'Arabian Sea', floats: 287, avgTemp: 28.5, avgSalinity: 36.2, status: 'normal', trend: 'up', coverage: 94 },
  { id: 'indian-ocean', name: 'Indian Ocean', floats: 1245, avgTemp: 24.1, avgSalinity: 34.8, status: 'normal', trend: 'stable', coverage: 91 },
  { id: 'pacific-ocean', name: 'Pacific Ocean', floats: 1876, avgTemp: 18.7, avgSalinity: 34.2, status: 'warning', trend: 'down', coverage: 87 },
  { id: 'atlantic-ocean', name: 'Atlantic Ocean', floats: 681, avgTemp: 15.9, avgSalinity: 35.1, status: 'normal', trend: 'up', coverage: 92 },
];

const metrics = [
  { id: 'overview', label: 'Overview' },
  { id: 'performance', label: 'Regions' },
  { id: 'quality', label: 'Quality' },
];

function TrendIcon({ trend }: { trend: string }) {
  if (trend === 'up') return <ArrowUp className="h-3 w-3 text-success" />;
  if (trend === 'down') return <ArrowDown className="h-3 w-3 text-danger" />;
  return <Minus className="h-3 w-3 text-muted-foreground" />;
}

export default function OceanAnalytics({ className, isVisible }: OceanAnalyticsProps) {
  const [selectedMetric, setSelectedMetric] = useState('overview');

  if (!isVisible) return null;

  return (
    <motion.aside
      className={cn('fixed top-[4.5rem] left-5 z-30 w-72 max-h-[calc(100vh-8rem)]', className)}
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -16 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="glass-panel flex flex-col overflow-hidden rounded-xl">
        <div className="panel-header">
          <div>
            <p className="panel-title flex items-center gap-2">
              <BarChart3 className="h-3.5 w-3.5 text-primary" strokeWidth={1.75} />
              Analytics
            </p>
            <p className="panel-subtitle">Global ocean metrics</p>
          </div>
        </div>

        <div className="flex gap-1 border-b border-border/40 px-4 pb-3">
          {metrics.map((metric) => (
            <button
              key={metric.id}
              type="button"
              onClick={() => setSelectedMetric(metric.id)}
              className={cn(
                'rounded-md px-2.5 py-1 text-xs font-medium transition-colors',
                selectedMetric === metric.id
                  ? 'bg-muted text-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {metric.label}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto scrollbar-refined p-4">
          <AnimatePresence mode="wait">
            {selectedMetric === 'overview' && (
              <motion.div key="overview" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { value: '4,247', label: 'Total floats' },
                    { value: '47', label: 'Regions' },
                    { value: '2.8M', label: 'Data points' },
                    { value: '12', label: 'Anomalies' },
                  ].map((stat) => (
                    <div key={stat.label} className="metric-card text-center">
                      <p className="stat-value">{stat.value}</p>
                      <p className="stat-label mt-1">{stat.label}</p>
                    </div>
                  ))}
                </div>

                <div className="metric-card">
                  <div className="flex items-center justify-between mb-2">
                    <p className="stat-label">System health</p>
                    <p className="font-mono-data text-sm text-success">98.1%</p>
                  </div>
                  <Progress value={98.1} className="h-1" />
                </div>

                <div className="metric-card">
                  <p className="stat-label mb-3">Global averages</p>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div>
                      <p className="font-mono-data text-sm font-medium">16.8°</p>
                      <p className="stat-label mt-0.5">Temp</p>
                    </div>
                    <div>
                      <p className="font-mono-data text-sm font-medium">34.7</p>
                      <p className="stat-label mt-0.5">Salinity</p>
                    </div>
                    <div>
                      <p className="font-mono-data text-sm font-medium">94.2%</p>
                      <p className="stat-label mt-0.5">Quality</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {selectedMetric === 'performance' && (
              <motion.div key="performance" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-2">
                {regions.map((region) => (
                  <div key={region.id} className="metric-card">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className={cn(
                          'status-dot',
                          region.status === 'normal' ? 'bg-success' :
                          region.status === 'warning' ? 'bg-warning' : 'bg-destructive'
                        )} />
                        <span className="text-sm font-medium">{region.name}</span>
                        <TrendIcon trend={region.trend} />
                      </div>
                      <span className="font-mono-data text-xs text-muted-foreground">{region.floats}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div>
                        <p className="font-mono-data text-xs">{region.avgTemp.toFixed(1)}°</p>
                        <p className="stat-label">Temp</p>
                      </div>
                      <div>
                        <p className="font-mono-data text-xs">{region.avgSalinity.toFixed(1)}</p>
                        <p className="stat-label">Salinity</p>
                      </div>
                      <div>
                        <p className="font-mono-data text-xs">{region.coverage}%</p>
                        <p className="stat-label">Coverage</p>
                      </div>
                    </div>
                    <Progress value={region.coverage} className="h-0.5 mt-2" />
                  </div>
                ))}
              </motion.div>
            )}

            {selectedMetric === 'quality' && (
              <motion.div key="quality" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-3">
                <div className="metric-card">
                  <p className="stat-label mb-3">Data quality distribution</p>
                  <div className="space-y-2.5">
                    {[
                      { quality: 'Excellent', percentage: 87 },
                      { quality: 'Good', percentage: 11 },
                      { quality: 'Fair', percentage: 2 },
                    ].map((item) => (
                      <div key={item.quality} className="flex items-center gap-3">
                        <span className="w-14 text-xs text-muted-foreground">{item.quality}</span>
                        <div className="flex-1 h-1 overflow-hidden rounded-full bg-muted">
                          <div className="h-full bg-primary/60 rounded-full" style={{ width: `${item.percentage}%` }} />
                        </div>
                        <span className="w-8 font-mono-data text-xs text-right">{item.percentage}%</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="metric-card text-center">
                  <p className="stat-value">94.2%</p>
                  <p className="stat-label mt-1">Quality score</p>
                  <div className="mt-2 flex items-center justify-center gap-1.5 text-xs text-success">
                    <TrendingUp className="h-3.5 w-3.5" />
                    <span>+2.3% this month</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.aside>
  );
}
