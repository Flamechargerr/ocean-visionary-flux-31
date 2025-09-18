import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, Thermometer, Droplets, Navigation, X, Download, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface DataPoint {
  id: string;
  name: string;
  value: number;
  unit: string;
  trend: 'up' | 'down' | 'stable';
  icon: React.ElementType;
  color: string;
}

interface DataPanelProps {
  selectedRegion: string | null;
  onClose: () => void;
  className?: string;
}

export default function DataPanel({ selectedRegion, onClose, className }: DataPanelProps) {
  const [activeTab, setActiveTab] = useState('overview');

  const mockData: DataPoint[] = [
    {
      id: 'temperature',
      name: 'Sea Surface Temperature',
      value: 28.5,
      unit: '°C',
      trend: 'up',
      icon: Thermometer,
      color: 'hsl(10 85% 65%)'
    },
    {
      id: 'salinity',
      name: 'Salinity',
      value: 35.2,
      unit: 'PSU',
      trend: 'stable',
      icon: Droplets,
      color: 'hsl(180 100% 50%)'
    },
    {
      id: 'current',
      name: 'Current Speed',
      value: 1.8,
      unit: 'm/s',
      trend: 'down',
      icon: Navigation,
      color: 'hsl(210 100% 50%)'
    }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'argo', label: 'ARGO Floats' },
    { id: 'historical', label: 'Historical' }
  ];

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-green-400" />;
      case 'down':
        return <TrendingUp className="w-4 h-4 text-red-400 rotate-180" />;
      default:
        return <div className="w-4 h-4 bg-yellow-400 rounded-full" />;
    }
  };

  if (!selectedRegion) return null;

  return (
    <AnimatePresence>
      <motion.div
        className={`fixed top-8 right-8 z-50 w-96 max-h-[80vh] ${className}`}
        initial={{ x: 400, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: 400, opacity: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <Card className="glass-intense overflow-hidden">
          <CardHeader className="relative pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="holo-text text-xl font-bold">
                {selectedRegion.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </CardTitle>
              <Button
                onClick={onClose}
                className="w-8 h-8 p-0 rounded-full bg-transparent hover:bg-destructive/20"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
            
            {/* Tab Navigation */}
            <div className="flex gap-1 mt-4">
              {tabs.map((tab) => (
                <Button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 text-sm rounded-lg transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-transparent hover:bg-primary/20'
                  }`}
                >
                  {tab.label}
                </Button>
              ))}
            </div>
          </CardHeader>

          <CardContent className="space-y-4 max-h-96 overflow-y-auto">
            <AnimatePresence mode="wait">
              {activeTab === 'overview' && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-4"
                >
                  {mockData.map((dataPoint, index) => {
                    const Icon = dataPoint.icon;
                    return (
                      <motion.div
                        key={dataPoint.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="glass-panel p-4 rounded-xl hover-lift"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div
                              className="w-10 h-10 rounded-full flex items-center justify-center"
                              style={{ backgroundColor: `${dataPoint.color}20` }}
                            >
                              <Icon 
                                className="w-5 h-5" 
                                style={{ color: dataPoint.color }} 
                              />
                            </div>
                            <div>
                              <h4 className="font-medium text-sm">{dataPoint.name}</h4>
                              <div className="flex items-center gap-2 mt-1">
                                <span className="text-2xl font-bold">
                                  {dataPoint.value}
                                </span>
                                <span className="text-sm text-muted-foreground">
                                  {dataPoint.unit}
                                </span>
                              </div>
                            </div>
                          </div>
                          {getTrendIcon(dataPoint.trend)}
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>
              )}

              {activeTab === 'argo' && (
                <motion.div
                  key="argo"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-4"
                >
                  <div className="glass-panel p-4 rounded-xl">
                    <h4 className="font-semibold mb-2">Active ARGO Floats</h4>
                    <div className="grid grid-cols-2 gap-4">
                      {[...Array(4)].map((_, i) => (
                        <div key={i} className="text-center">
                          <div className="w-12 h-12 mx-auto bg-primary/20 rounded-full flex items-center justify-center mb-2">
                            <div className="w-3 h-3 bg-primary rounded-full animate-pulse-glow" />
                          </div>
                          <p className="text-xs font-medium">Float {5900 + i}</p>
                          <p className="text-xs text-muted-foreground">Active</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'historical' && (
                <motion.div
                  key="historical"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-4"
                >
                  <div className="glass-panel p-4 rounded-xl">
                    <h4 className="font-semibold mb-3">30-Day Trends</h4>
                    <div className="space-y-3">
                      {mockData.map((data) => (
                        <div key={data.id} className="flex items-center justify-between">
                          <span className="text-sm">{data.name}</span>
                          <div className="flex items-center gap-2">
                            <div className="w-16 h-2 bg-card rounded-full overflow-hidden">
                              <div 
                                className="h-full rounded-full"
                                style={{ 
                                  width: `${Math.random() * 100}%`,
                                  backgroundColor: data.color 
                                }}
                              />
                            </div>
                            <span className="text-xs text-muted-foreground">
                              {data.trend === 'up' ? '+' : data.trend === 'down' ? '-' : ''}
                              {(Math.random() * 10).toFixed(1)}%
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Action Buttons */}
            <div className="flex gap-2 pt-4 border-t border-border/50">
              <Button className="flex-1 btn-morph">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button className="flex-1 btn-morph">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </AnimatePresence>
  );
}