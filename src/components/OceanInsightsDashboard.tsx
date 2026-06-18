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
  Zap,
  Eye,
  Brain,
  Target,
  X,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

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
    title: 'Temperature Anomaly Detected',
    description: 'Unusual temperature pattern showing 2.3C increase over 7-day average',
    value: '+2.3C',
    change: 15.2,
    trend: 'up',
    confidence: 87,
    category: 'temperature',
    severity: 'medium',
    icon: Thermometer,
  },
  {
    id: 'salinity-gradient',
    title: 'Salinity Gradient Shift',
    description: 'Strong salinity gradient detected indicating potential upwelling activity',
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
    title: 'Ocean Current Acceleration',
    description: 'Current velocity increased by 23% in the past 48 hours, suggesting weather system influence',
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
    title: 'Mesoscale Eddy Formation',
    description: 'New anticyclonic eddy detected forming northwest of current position',
    value: '~150km',
    change: 0,
    trend: 'stable',
    confidence: 78,
    category: 'anomaly',
    severity: 'medium',
    icon: Activity,
  },
  {
    id: 'float-behavior',
    title: 'ARGO Float Anomalous Behavior',
    description: 'Float ARGO_0234 showing irregular dive patterns, potential equipment drift',
    value: '15m',
    change: -12.3,
    trend: 'down',
    confidence: 82,
    category: 'anomaly',
    severity: 'critical',
    icon: Target,
  },
];

const categories = [
  { id: 'all', label: 'All Insights', icon: Brain },
  { id: 'temperature', label: 'Temperature', icon: Thermometer },
  { id: 'salinity', label: 'Salinity', icon: Droplets },
  { id: 'current', label: 'Currents', icon: Navigation },
  { id: 'anomaly', label: 'Anomalies', icon: Eye },
];

export default function OceanInsightsDashboard({
  isVisible,
  onClose,
  selectedRegion,
}: OceanInsightsDashboardProps) {
  const [isMaximized, setIsMaximized] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [insights, setInsights] = useState<Insight[]>(demoInsights);

  useEffect(() => {
    if (!isVisible) return;
    setInsights(demoInsights);
  }, [isVisible, selectedRegion]);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'text-green-400';
      case 'medium': return 'text-yellow-400';
      case 'high': return 'text-orange-400';
      case 'critical': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const getSeverityBg = (severity: string) => {
    switch (severity) {
      case 'low': return 'bg-green-400/15';
      case 'medium': return 'bg-yellow-400/15';
      case 'high': return 'bg-orange-400/15';
      case 'critical': return 'bg-red-400/15';
      default: return 'bg-gray-400/15';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-4 h-4 text-green-400" />;
      case 'down': return <TrendingUp className="w-4 h-4 text-red-400 rotate-180" />;
      default: return <div className="w-4 h-4 bg-gray-400 rounded-full" />;
    }
  };

  const filteredInsights =
    activeCategory === 'all'
      ? insights
      : insights.filter((insight) => insight.category === activeCategory);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        className={`fixed ${
          isMaximized ? 'inset-4' : 'top-24 left-1/2 -translate-x-1/2 w-[90vw] max-w-5xl'
        } z-40 h-[80vh] max-h-[700px]`}
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 30 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      >
        <Card className="border border-border/50 bg-card/95 backdrop-blur-md h-full overflow-hidden">
          <CardHeader className="pb-3 border-b border-border/30">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center">
                  <Brain className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-lg font-semibold">Ocean Insights</CardTitle>
                  <p className="text-xs text-muted-foreground">
                    Ocean intelligence {selectedRegion ? `for ${selectedRegion.replace(/-/g, ' ')}` : 'global analysis'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs">
                  <Zap className="w-3 h-3 mr-1 text-green-400" />
                  Active
                </Badge>
                <Button
                  onClick={() => setIsMaximized(!isMaximized)}
                  variant="ghost"
                  size="sm"
                  className="w-8 h-8 p-0"
                >
                  {isMaximized ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </Button>
                <Button onClick={onClose} variant="ghost" size="sm" className="w-8 h-8 p-0">
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="flex gap-2 mt-3 overflow-x-auto">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <Button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    variant={activeCategory === category.id ? 'default' : 'outline'}
                    size="sm"
                    className="text-xs px-3 h-7 whitespace-nowrap"
                  >
                    <Icon className="w-3.5 h-3.5 mr-1.5" />
                    {category.label}
                  </Button>
                );
              })}
            </div>
          </CardHeader>

          <CardContent className="p-0 h-full overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-3 h-full">
              <div className="lg:col-span-2 p-4 overflow-y-auto scrollbar-hide">
                <div className="space-y-3">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-semibold">
                      Active Insights ({filteredInsights.length})
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Activity className="w-3.5 h-3.5 text-green-400" />
                      <span>Real-time analysis</span>
                    </div>
                  </div>

                  <AnimatePresence>
                    {filteredInsights.map((insight, index) => {
                      const Icon = insight.icon;
                      return (
                        <motion.div
                          key={insight.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ delay: index * 0.05, duration: 0.25 }}
                          className="p-4 rounded-lg border border-border/40 bg-muted/30 hover:bg-muted/40 transition-colors"
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-3">
                              <div
                                className={`w-10 h-10 rounded-lg flex items-center justify-center ${getSeverityBg(
                                  insight.severity
                                )}`}
                              >
                                <Icon className={`w-5 h-5 ${getSeverityColor(insight.severity)}`} />
                              </div>
                              <div>
                                <h4 className="font-semibold text-sm">{insight.title}</h4>
                                <div className="flex items-center gap-2 mt-1">
                                  <Badge variant="outline" className={getSeverityColor(insight.severity)}>
                                    {insight.severity.toUpperCase()}
                                  </Badge>
                                  <span className="text-xs text-muted-foreground">
                                    Confidence: {insight.confidence}%
                                  </span>
                                </div>
                              </div>
                            </div>

                            <div className="text-right">
                              <div className="text-lg font-semibold flex items-center gap-2">
                                {insight.value}
                                {getTrendIcon(insight.trend)}
                              </div>
                              <div
                                className={`text-xs font-medium ${
                                  insight.change > 0 ? 'text-green-400' : 'text-red-400'
                                }`}
                              >
                                {insight.change > 0 ? '+' : ''}
                                {insight.change.toFixed(1)}%
                              </div>
                            </div>
                          </div>

                          <p className="text-sm text-muted-foreground mb-3">{insight.description}</p>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-muted-foreground">Confidence:</span>
                              <div className="w-20 h-1.5 bg-muted rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-primary/60"
                                  style={{ width: `${insight.confidence}%` }}
                                />
                              </div>
                              <span className="text-xs font-mono">{insight.confidence}%</span>
                            </div>

                            <Button size="sm" variant="outline" className="h-7 text-xs">
                              <Eye className="w-3 h-3 mr-1" />
                              Investigate
                            </Button>
                          </div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>
              </div>

              <div className="border-l border-border/30 bg-muted/20 p-4">
                <h3 className="text-sm font-semibold mb-4">Analysis Summary</h3>

                <div className="space-y-4">
                  <div className="p-3 rounded-lg border border-border/40 bg-muted/30">
                    <h4 className="font-medium text-sm mb-2">Severity Distribution</h4>
                    <div className="space-y-2">
                      {[
                        { level: 'Critical', count: 1, color: 'bg-red-400' },
                        { level: 'High', count: 1, color: 'bg-orange-400' },
                        { level: 'Medium', count: 2, color: 'bg-yellow-400' },
                        { level: 'Low', count: 1, color: 'bg-green-400' },
                      ].map((item) => (
                        <div key={item.level} className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
                            <span className="text-sm">{item.level}</span>
                          </div>
                          <span className="text-sm font-medium">{item.count}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-3 rounded-lg border border-border/40 bg-muted/30 text-center">
                    <h4 className="font-medium text-sm mb-2">Regional Health Score</h4>
                    <div className="text-3xl font-semibold mb-2">8.7/10</div>
                    <Progress value={87} className="h-1.5 mb-2" />
                    <p className="text-xs text-muted-foreground">Good overall conditions</p>
                  </div>

                  <div className="space-y-2">
                    <Button variant="outline" size="sm" className="w-full h-8 text-xs">
                      <BarChart3 className="w-3.5 h-3.5 mr-2" />
                      Generate Report
                    </Button>
                    <Button variant="outline" size="sm" className="w-full h-8 text-xs">
                      <Globe className="w-3.5 h-3.5 mr-2" />
                      Compare Regions
                    </Button>
                    <Button variant="outline" size="sm" className="w-full h-8 text-xs">
                      <TrendingUp className="w-3.5 h-3.5 mr-2" />
                      Forecast Trends
                    </Button>
                  </div>

                  <div className="p-3 rounded-lg border border-border/40 bg-muted/30">
                    <h4 className="font-medium text-sm mb-2">Data Sources</h4>
                    <div className="space-y-1.5 text-xs">
                      <div className="flex justify-between">
                        <span>ARGO Floats</span>
                        <span className="text-green-400">247 active</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Satellite Data</span>
                        <span className="text-green-400">Real-time</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Weather Models</span>
                        <span className="text-green-400">Updated</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Historical DB</span>
                        <span className="text-green-400">15yr archive</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </AnimatePresence>
  );
}
