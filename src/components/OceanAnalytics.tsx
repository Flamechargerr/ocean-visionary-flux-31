import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BarChart3,
  Zap,
  Target,
  Globe,
  Activity,
  TrendingUp,
  TrendingDown,
  Minus,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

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
  {
    id: 'arabian-sea',
    name: 'Arabian Sea',
    floats: 287,
    avgTemp: 28.5,
    avgSalinity: 36.2,
    status: 'normal',
    trend: 'up',
    coverage: 94,
  },
  {
    id: 'indian-ocean',
    name: 'Indian Ocean',
    floats: 1245,
    avgTemp: 24.1,
    avgSalinity: 34.8,
    status: 'normal',
    trend: 'stable',
    coverage: 91,
  },
  {
    id: 'pacific-ocean',
    name: 'Pacific Ocean',
    floats: 1876,
    avgTemp: 18.7,
    avgSalinity: 34.2,
    status: 'warning',
    trend: 'down',
    coverage: 87,
  },
  {
    id: 'atlantic-ocean',
    name: 'Atlantic Ocean',
    floats: 681,
    avgTemp: 15.9,
    avgSalinity: 35.1,
    status: 'normal',
    trend: 'up',
    coverage: 92,
  },
];

const metrics = [
  { id: 'overview', name: 'Overview', icon: BarChart3 },
  { id: 'performance', name: 'Performance', icon: Zap },
  { id: 'quality', name: 'Quality', icon: Target },
];

export default function OceanAnalytics({ className, isVisible }: OceanAnalyticsProps) {
  const [selectedMetric, setSelectedMetric] = useState('overview');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'normal': return 'text-green-400';
      case 'warning': return 'text-yellow-400';
      case 'critical': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-4 h-4 text-green-400" />;
      case 'down': return <TrendingDown className="w-4 h-4 text-red-400" />;
      default: return <Minus className="w-4 h-4 text-gray-400" />;
    }
  };

  if (!isVisible) return null;

  return (
    <motion.div
      className={`fixed top-1/2 left-16 -translate-y-1/2 w-72 max-h-[700px] z-20 ${className}`}
      initial={{ x: -400, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -400, opacity: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <Card className="border border-border/50 bg-card/95 backdrop-blur-md overflow-hidden">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-primary" />
              Ocean Analytics
            </CardTitle>
            <Badge variant="outline" className="text-xs">
              <Activity className="w-3 h-3 mr-1 text-green-400" />
              Live
            </Badge>
          </div>

          <div className="flex gap-1 mt-3">
            {metrics.map((metric) => {
              const Icon = metric.icon;
              return (
                <Button
                  key={metric.id}
                  onClick={() => setSelectedMetric(metric.id)}
                  variant={selectedMetric === metric.id ? 'default' : 'ghost'}
                  size="sm"
                  className="h-7 text-xs px-2.5"
                >
                  <Icon className="w-3.5 h-3.5 mr-1" />
                  {metric.name}
                </Button>
              );
            })}
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <div className="max-h-96 overflow-y-auto scrollbar-hide">
            <AnimatePresence mode="wait">
              {selectedMetric === 'overview' && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="p-3 space-y-3"
                >
                  <div className="grid grid-cols-2 gap-2">
                    <div className="p-3 rounded-md border border-border/40 bg-muted/30 text-center">
                      <div className="text-xl font-semibold">4,247</div>
                      <div className="text-xs text-muted-foreground">Total Floats</div>
                    </div>
                    <div className="p-3 rounded-md border border-border/40 bg-muted/30 text-center">
                      <div className="text-xl font-semibold">47</div>
                      <div className="text-xs text-muted-foreground">Regions</div>
                    </div>
                    <div className="p-3 rounded-md border border-border/40 bg-muted/30 text-center">
                      <div className="text-xl font-semibold">2.8M</div>
                      <div className="text-xs text-muted-foreground">Data Points</div>
                    </div>
                    <div className="p-3 rounded-md border border-border/40 bg-muted/30 text-center">
                      <div className="text-xl font-semibold">12</div>
                      <div className="text-xs text-muted-foreground">Anomalies</div>
                    </div>
                  </div>

                  <div className="p-3 rounded-md border border-border/40 bg-muted/30">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-sm">System Health</h4>
                      <span className="text-base font-semibold text-green-400">98.1%</span>
                    </div>
                    <Progress value={98.1} className="h-1.5" />
                  </div>

                  <div className="p-3 rounded-md border border-border/40 bg-muted/30">
                    <h4 className="font-medium text-sm mb-2">Global Averages</h4>
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div>
                        <div className="text-lg font-semibold text-red-400">16.8C</div>
                        <div className="text-xs text-muted-foreground">Temp</div>
                      </div>
                      <div>
                        <div className="text-lg font-semibold text-blue-400">34.7</div>
                        <div className="text-xs text-muted-foreground">Salinity</div>
                      </div>
                      <div>
                        <div className="text-lg font-semibold text-green-400">94.2%</div>
                        <div className="text-xs text-muted-foreground">Quality</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {selectedMetric === 'performance' && (
                <motion.div
                  key="performance"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="p-3 space-y-3"
                >
                  <h4 className="font-medium text-sm">Regional Performance</h4>
                  {regions.map((region, index) => (
                    <motion.div
                      key={region.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="p-3 rounded-md border border-border/40 bg-muted/30"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${
                            region.status === 'normal' ? 'bg-green-400' :
                            region.status === 'warning' ? 'bg-yellow-400' : 'bg-red-400'
                          }`} />
                          <span className="font-medium text-sm">{region.name}</span>
                          {getTrendIcon(region.trend)}
                        </div>
                        <Badge variant="outline" className={getStatusColor(region.status)}>
                          {region.floats} floats
                        </Badge>
                      </div>

                      <div className="grid grid-cols-3 gap-2 text-xs">
                        <div className="text-center">
                          <div className="font-mono font-semibold text-red-400">{region.avgTemp.toFixed(1)}C</div>
                          <div className="text-muted-foreground">Temp</div>
                        </div>
                        <div className="text-center">
                          <div className="font-mono font-semibold text-blue-400">{region.avgSalinity.toFixed(1)}</div>
                          <div className="text-muted-foreground">Salinity</div>
                        </div>
                        <div className="text-center">
                          <div className="font-mono font-semibold text-green-400">{region.coverage}%</div>
                          <div className="text-muted-foreground">Coverage</div>
                        </div>
                      </div>

                      <Progress value={region.coverage} className="h-1 mt-2" />
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {selectedMetric === 'quality' && (
                <motion.div
                  key="quality"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="p-3 space-y-3"
                >
                  <div className="p-3 rounded-md border border-border/40 bg-muted/30">
                    <h4 className="font-medium text-sm mb-2">Data Quality</h4>
                    <div className="space-y-2">
                      {[
                        { quality: 'Excellent', percentage: 87, color: 'bg-green-400' },
                        { quality: 'Good', percentage: 11, color: 'bg-blue-400' },
                        { quality: 'Fair', percentage: 2, color: 'bg-yellow-400' },
                      ].map((item) => (
                        <div key={item.quality} className="flex items-center gap-3">
                          <div className="w-14 text-xs text-muted-foreground">{item.quality}</div>
                          <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                            <div className={`h-full ${item.color}`} style={{ width: `${item.percentage}%` }} />
                          </div>
                          <div className="w-8 text-xs font-mono text-right">{item.percentage}%</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-3 rounded-md border border-border/40 bg-muted/30 text-center">
                    <div className="text-3xl font-semibold mb-1">94.2%</div>
                    <div className="text-sm text-muted-foreground mb-2">Current Quality Score</div>
                    <div className="flex items-center justify-center gap-2 text-sm">
                      <TrendingUp className="w-4 h-4 text-green-400" />
                      <span className="text-green-400">+2.3% this month</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
