import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BarChart3, 
  TrendingUp, 
  Waves, 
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
  Minimize2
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

export default function OceanInsightsDashboard({ 
  isVisible, 
  onClose, 
  selectedRegion 
}: OceanInsightsDashboardProps) {
  const [isMaximized, setIsMaximized] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [insights, setInsights] = useState<Insight[]>([]);

  // Generate dynamic insights based on region and real-time data
  useEffect(() => {
    if (!isVisible) return;

    const generateInsights = () => {
      const baseInsights: Insight[] = [
        {
          id: 'temp-anomaly',
          title: 'Temperature Anomaly Detected',
          description: `Unusual temperature pattern in ${selectedRegion || 'Arabian Sea'} region shows 2.3°C increase over 7-day average`,
          value: '+2.3°C',
          change: 15.2,
          trend: 'up',
          confidence: 87,
          category: 'temperature',
          severity: 'medium',
          icon: Thermometer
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
          icon: Droplets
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
          icon: Navigation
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
          icon: Activity
        },
        {
          id: 'float-behavior',
          title: 'ARGO Float Anomalous Behavior',
          description: 'Float ARGO_0234 showing irregular dive patterns, potential equipment drift',
          value: '±15m',
          change: -12.3,
          trend: 'down',
          confidence: 82,
          category: 'anomaly',
          severity: 'critical',
          icon: Target
        }
      ];

      setInsights(baseInsights);
    };

    generateInsights();
    
    // Update insights every 30 seconds
    const interval = setInterval(generateInsights, 30000);
    return () => clearInterval(interval);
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
      case 'low': return 'bg-green-400/20';
      case 'medium': return 'bg-yellow-400/20';
      case 'high': return 'bg-orange-400/20';
      case 'critical': return 'bg-red-400/20';
      default: return 'bg-gray-400/20';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return '↗️';
      case 'down': return '↘️';
      default: return '→';
    }
  };

  const categories = [
    { id: 'all', label: 'All Insights', icon: Brain },
    { id: 'temperature', label: 'Temperature', icon: Thermometer },
    { id: 'salinity', label: 'Salinity', icon: Droplets },
    { id: 'current', label: 'Currents', icon: Navigation },
    { id: 'anomaly', label: 'Anomalies', icon: Eye }
  ];

  const filteredInsights = activeCategory === 'all' 
    ? insights 
    : insights.filter(insight => insight.category === activeCategory);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        className={`fixed ${isMaximized ? 'inset-4' : 'top-24 left-1/2 transform -translate-x-1/2 w-[90vw] max-w-6xl'} z-50 h-[80vh] max-h-[800px]`}
        initial={{ opacity: 0, scale: 0.9, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 50 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <Card className="glass-intense h-full overflow-hidden">
          <CardHeader className="pb-4 border-b border-border/50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center shadow-glow">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-2xl font-bold holo-text">
                    Ocean Insights AI Dashboard
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Real-time ocean intelligence • {selectedRegion || 'Global Analysis'}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="glass-panel">
                  <Zap className="w-3 h-3 mr-1 text-green-400 animate-pulse" />
                  AI Active
                </Badge>
                <Button
                  onClick={() => setIsMaximized(!isMaximized)}
                  className="w-10 h-10 p-0 rounded-lg bg-transparent hover:bg-primary/20"
                >
                  {isMaximized ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </Button>
                <Button
                  onClick={onClose}
                  className="w-10 h-10 p-0 rounded-lg bg-transparent hover:bg-destructive/20"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Category Filters */}
            <div className="flex gap-2 mt-4 overflow-x-auto">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <Button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={`px-4 py-2 text-sm rounded-lg transition-all duration-200 flex items-center gap-2 whitespace-nowrap ${
                      activeCategory === category.id
                        ? 'bg-primary text-primary-foreground shadow-glow'
                        : 'bg-transparent hover:bg-primary/20'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {category.label}
                  </Button>
                );
              })}
            </div>
          </CardHeader>

          <CardContent className="p-0 h-full overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-3 h-full">
              {/* Main Insights Panel */}
              <div className="lg:col-span-2 p-6 overflow-y-auto scrollbar-hide">
                <div className="space-y-4">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold">
                      Active Insights ({filteredInsights.length})
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Activity className="w-4 h-4 text-green-400 animate-pulse" />
                      <span>Real-time Analysis</span>
                    </div>
                  </div>

                  <AnimatePresence>
                    {filteredInsights.map((insight, index) => {
                      const Icon = insight.icon;
                      return (
                        <motion.div
                          key={insight.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                          transition={{ delay: index * 0.1, duration: 0.3 }}
                          className="glass-panel p-5 rounded-xl hover-lift"
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${getSeverityBg(insight.severity)}`}>
                                <Icon className={`w-6 h-6 ${getSeverityColor(insight.severity)}`} />
                              </div>
                              <div>
                                <h4 className="font-semibold text-lg">{insight.title}</h4>
                                <div className="flex items-center gap-3 mt-1">
                                  <Badge variant="outline" className={getSeverityColor(insight.severity)}>
                                    {insight.severity.toUpperCase()}
                                  </Badge>
                                  <span className="text-sm text-muted-foreground">
                                    Confidence: {insight.confidence}%
                                  </span>
                                </div>
                              </div>
                            </div>
                            
                            <div className="text-right">
                              <div className="text-2xl font-bold holo-text flex items-center gap-2">
                                {insight.value}
                                <span className="text-lg">{getTrendIcon(insight.trend)}</span>
                              </div>
                              <div className={`text-sm font-semibold ${
                                insight.change > 0 ? 'text-green-400' : 'text-red-400'
                              }`}>
                                {insight.change > 0 ? '+' : ''}{insight.change.toFixed(1)}%
                              </div>
                            </div>
                          </div>
                          
                          <p className="text-sm text-muted-foreground mb-4">
                            {insight.description}
                          </p>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-muted-foreground">Confidence:</span>
                              <div className="w-24 h-2 bg-card rounded-full overflow-hidden">
                                <motion.div
                                  className="h-full bg-gradient-primary"
                                  initial={{ width: 0 }}
                                  animate={{ width: `${insight.confidence}%` }}
                                  transition={{ delay: 0.5, duration: 0.8 }}
                                />
                              </div>
                              <span className="text-xs font-mono">{insight.confidence}%</span>
                            </div>
                            
                            <Button size="sm" className="h-8 text-xs btn-morph">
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

              {/* Analytics Summary Sidebar */}
              <div className="border-l border-border/50 bg-card/20 p-6">
                <h3 className="text-lg font-semibold mb-6 holo-text">Analysis Summary</h3>
                
                <div className="space-y-6">
                  {/* Severity Distribution */}
                  <div className="glass-panel p-4 rounded-xl">
                    <h4 className="font-semibold mb-3 text-sm">Severity Distribution</h4>
                    <div className="space-y-3">
                      {[
                        { level: 'Critical', count: 1, color: 'bg-red-400' },
                        { level: 'High', count: 1, color: 'bg-orange-400' },
                        { level: 'Medium', count: 2, color: 'bg-yellow-400' },
                        { level: 'Low', count: 1, color: 'bg-green-400' }
                      ].map((item) => (
                        <div key={item.level} className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${item.color}`} />
                            <span className="text-sm">{item.level}</span>
                          </div>
                          <span className="text-sm font-semibold">{item.count}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Regional Health Score */}
                  <div className="glass-panel p-4 rounded-xl">
                    <h4 className="font-semibold mb-3 text-sm">Regional Health Score</h4>
                    <div className="text-center">
                      <div className="text-3xl font-bold holo-text mb-2">8.7/10</div>
                      <Progress value={87} className="h-2 mb-2" />
                      <p className="text-xs text-muted-foreground">Good overall conditions</p>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="space-y-2">
                    <Button className="w-full btn-morph" size="sm">
                      <BarChart3 className="w-4 h-4 mr-2" />
                      Generate Report
                    </Button>
                    <Button className="w-full btn-morph" variant="outline" size="sm">
                      <Globe className="w-4 h-4 mr-2" />
                      Compare Regions
                    </Button>
                    <Button className="w-full btn-morph" variant="outline" size="sm">
                      <TrendingUp className="w-4 h-4 mr-2" />
                      Forecast Trends
                    </Button>
                  </div>

                  {/* Data Sources */}
                  <div className="glass-panel p-4 rounded-xl">
                    <h4 className="font-semibold mb-3 text-sm">Data Sources</h4>
                    <div className="space-y-2 text-xs">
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