import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart3, TrendingUp, Zap, Database, Globe, Activity, Eye, Target } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

interface AnalyticsData {
  totalFloats: number;
  activeFloats: number;
  regionsMonitored: number;
  dataPoints: number;
  averageTemp: number;
  averageSalinity: number;
  dataQualityScore: number;
  systemHealth: number;
  lastUpdate: Date;
  anomaliesDetected: number;
}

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

export default function OceanAnalytics({ className, isVisible }: OceanAnalyticsProps) {
  const [analytics, setAnalytics] = useState<AnalyticsData>({
    totalFloats: 4247,
    activeFloats: 4089,
    regionsMonitored: 47,
    dataPoints: 2847293,
    averageTemp: 16.8,
    averageSalinity: 34.7,
    dataQualityScore: 94.2,
    systemHealth: 98.1,
    lastUpdate: new Date(),
    anomaliesDetected: 12
  });

  const [regions, setRegions] = useState<RegionData[]>([
    {
      id: 'arabian-sea',
      name: 'Arabian Sea',
      floats: 287,
      avgTemp: 28.5,
      avgSalinity: 36.2,
      status: 'normal',
      trend: 'up',
      coverage: 94
    },
    {
      id: 'indian-ocean',
      name: 'Indian Ocean',
      floats: 1245,
      avgTemp: 24.1,
      avgSalinity: 34.8,
      status: 'normal',
      trend: 'stable',
      coverage: 91
    },
    {
      id: 'pacific-ocean',
      name: 'Pacific Ocean',
      floats: 1876,
      avgTemp: 18.7,
      avgSalinity: 34.2,
      status: 'warning',
      trend: 'down',
      coverage: 87
    },
    {
      id: 'atlantic-ocean',
      name: 'Atlantic Ocean',
      floats: 681,
      avgTemp: 15.9,
      avgSalinity: 35.1,
      status: 'normal',
      trend: 'up',
      coverage: 92
    }
  ]);

  const [selectedMetric, setSelectedMetric] = useState('overview');

  // Simulate real-time updates
  useEffect(() => {
    if (!isVisible) return;

    const interval = setInterval(() => {
      setAnalytics(prev => ({
        ...prev,
        dataPoints: prev.dataPoints + Math.floor(Math.random() * 10) + 1,
        lastUpdate: new Date(),
        systemHealth: Math.max(95, Math.min(100, prev.systemHealth + (Math.random() - 0.5) * 2))
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, [isVisible]);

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
      case 'up': return '↗️';
      case 'down': return '↘️';
      default: return '→';
    }
  };

  const metrics = [
    {
      id: 'overview',
      name: 'Overview',
      icon: BarChart3,
      color: 'text-primary'
    },
    {
      id: 'performance',
      name: 'Performance',
      icon: Zap,
      color: 'text-secondary'
    },
    {
      id: 'quality',
      name: 'Data Quality',
      icon: Target,
      color: 'text-accent'
    }
  ];

  if (!isVisible) return null;

  return (
    <motion.div
      className={`fixed top-1/2 left-8 transform -translate-y-1/2 w-80 max-h-[700px] z-40 ${className}`}
      initial={{ x: -400, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -400, opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <Card className="glass-intense overflow-hidden">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-bold holo-text flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-primary animate-pulse" />
              Ocean Analytics
            </CardTitle>
            <Badge variant="outline" className="glass-panel">
              <Activity className="w-3 h-3 mr-1 text-green-400" />
              Real-time
            </Badge>
          </div>

          {/* Metric Tabs */}
          <div className="flex gap-1 mt-4">
            {metrics.map((metric) => {
              const Icon = metric.icon;
              return (
                <Button
                  key={metric.id}
                  onClick={() => setSelectedMetric(metric.id)}
                  className={`px-3 py-2 text-xs rounded-lg transition-all duration-200 flex items-center gap-2 ${
                    selectedMetric === metric.id
                      ? 'bg-primary text-primary-foreground shadow-glow'
                      : 'bg-transparent hover:bg-primary/20'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${metric.color}`} />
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
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="p-4 space-y-4"
                >
                  {/* Key Metrics Grid */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="glass-panel p-3 rounded-xl text-center">
                      <div className="text-2xl font-bold holo-text">
                        {analytics.totalFloats.toLocaleString()}
                      </div>
                      <div className="text-xs text-muted-foreground">Total Floats</div>
                      <div className="flex items-center justify-center gap-1 mt-1">
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                        <span className="text-xs text-green-400">{analytics.activeFloats}</span>
                      </div>
                    </div>

                    <div className="glass-panel p-3 rounded-xl text-center">
                      <div className="text-2xl font-bold holo-text">
                        {analytics.regionsMonitored}
                      </div>
                      <div className="text-xs text-muted-foreground">Regions</div>
                      <div className="flex items-center justify-center gap-1 mt-1">
                        <Globe className="w-3 h-3 text-blue-400" />
                        <span className="text-xs text-blue-400">Global</span>
                      </div>
                    </div>

                    <div className="glass-panel p-3 rounded-xl text-center">
                      <div className="text-2xl font-bold holo-text">
                        {(analytics.dataPoints / 1000000).toFixed(1)}M
                      </div>
                      <div className="text-xs text-muted-foreground">Data Points</div>
                      <div className="flex items-center justify-center gap-1 mt-1">
                        <Database className="w-3 h-3 text-primary" />
                        <span className="text-xs text-primary">Live</span>
                      </div>
                    </div>

                    <div className="glass-panel p-3 rounded-xl text-center">
                      <div className="text-2xl font-bold holo-text">
                        {analytics.anomaliesDetected}
                      </div>
                      <div className="text-xs text-muted-foreground">Anomalies</div>
                      <div className="flex items-center justify-center gap-1 mt-1">
                        <Eye className="w-3 h-3 text-yellow-400" />
                        <span className="text-xs text-yellow-400">Detected</span>
                      </div>
                    </div>
                  </div>

                  {/* System Health */}
                  <div className="glass-panel p-4 rounded-xl">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold text-sm">System Health</h4>
                      <span className="text-lg font-bold text-green-400">
                        {analytics.systemHealth.toFixed(1)}%
                      </span>
                    </div>
                    <Progress value={analytics.systemHealth} className="h-2 mb-2" />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Network Status</span>
                      <span>Last Update: {analytics.lastUpdate.toLocaleTimeString()}</span>
                    </div>
                  </div>

                  {/* Ocean Averages */}
                  <div className="glass-panel p-4 rounded-xl">
                    <h4 className="font-semibold text-sm mb-3">Global Ocean Averages</h4>
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-xl font-bold text-red-400">
                          {analytics.averageTemp.toFixed(1)}°C
                        </div>
                        <div className="text-xs text-muted-foreground">Temperature</div>
                      </div>
                      <div>
                        <div className="text-xl font-bold text-blue-400">
                          {analytics.averageSalinity.toFixed(1)}
                        </div>
                        <div className="text-xs text-muted-foreground">Salinity PSU</div>
                      </div>
                      <div>
                        <div className="text-xl font-bold text-green-400">
                          {analytics.dataQualityScore.toFixed(1)}%
                        </div>
                        <div className="text-xs text-muted-foreground">Quality</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {selectedMetric === 'performance' && (
                <motion.div
                  key="performance"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="p-4 space-y-4"
                >
                  {/* Regional Performance */}
                  <div className="space-y-3">
                    <h4 className="font-semibold text-sm">Regional Performance</h4>
                    {regions.map((region, index) => (
                      <motion.div
                        key={region.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="glass-panel p-3 rounded-xl"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${
                              region.status === 'normal' ? 'bg-green-400' :
                              region.status === 'warning' ? 'bg-yellow-400' : 'bg-red-400'
                            }`} />
                            <span className="font-medium text-sm">{region.name}</span>
                            <span className="text-lg">{getTrendIcon(region.trend)}</span>
                          </div>
                          <Badge variant="outline" className={getStatusColor(region.status)}>
                            {region.floats} floats
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-3 gap-2 text-xs">
                          <div className="text-center">
                            <div className="font-mono font-semibold text-red-400">
                              {region.avgTemp.toFixed(1)}°C
                            </div>
                            <div className="text-muted-foreground">Temp</div>
                          </div>
                          <div className="text-center">
                            <div className="font-mono font-semibold text-blue-400">
                              {region.avgSalinity.toFixed(1)}
                            </div>
                            <div className="text-muted-foreground">Salinity</div>
                          </div>
                          <div className="text-center">
                            <div className="font-mono font-semibold text-green-400">
                              {region.coverage}%
                            </div>
                            <div className="text-muted-foreground">Coverage</div>
                          </div>
                        </div>
                        
                        <Progress value={region.coverage} className="h-1 mt-2" />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {selectedMetric === 'quality' && (
                <motion.div
                  key="quality"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="p-4 space-y-4"
                >
                  {/* Data Quality Metrics */}
                  <div className="glass-panel p-4 rounded-xl">
                    <h4 className="font-semibold text-sm mb-3">Data Quality Distribution</h4>
                    <div className="space-y-3">
                      {[
                        { quality: 'Excellent', percentage: 87, color: 'bg-green-400' },
                        { quality: 'Good', percentage: 11, color: 'bg-blue-400' },
                        { quality: 'Fair', percentage: 2, color: 'bg-yellow-400' },
                        { quality: 'Poor', percentage: 0, color: 'bg-red-400' }
                      ].map((item) => (
                        <div key={item.quality} className="flex items-center gap-3">
                          <div className="w-16 text-xs text-muted-foreground">{item.quality}</div>
                          <div className="flex-1 h-2 bg-card rounded-full overflow-hidden">
                            <motion.div
                              className={`h-full ${item.color}`}
                              initial={{ width: 0 }}
                              animate={{ width: `${item.percentage}%` }}
                              transition={{ delay: 0.5, duration: 0.8 }}
                            />
                          </div>
                          <div className="w-8 text-xs font-mono text-right">{item.percentage}%</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quality Score Trend */}
                  <div className="glass-panel p-4 rounded-xl">
                    <h4 className="font-semibold text-sm mb-3">Quality Score Trend</h4>
                    <div className="text-center">
                      <div className="text-4xl font-bold holo-text mb-2">
                        {analytics.dataQualityScore.toFixed(1)}%
                      </div>
                      <div className="text-sm text-muted-foreground mb-3">Current Quality Score</div>
                      <div className="flex items-center justify-center gap-2 text-sm">
                        <TrendingUp className="w-4 h-4 text-green-400" />
                        <span className="text-green-400">+2.3% this month</span>
                      </div>
                    </div>
                  </div>

                  {/* Validation Status */}
                  <div className="glass-panel p-4 rounded-xl">
                    <h4 className="font-semibold text-sm mb-3">Validation Status</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Real-time Validation</span>
                        <span className="text-green-400">Active</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Quality Control</span>
                        <span className="text-green-400">Passed</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Data Integrity</span>
                        <span className="text-green-400">Verified</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Anomaly Detection</span>
                        <span className="text-yellow-400">12 detected</span>
                      </div>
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