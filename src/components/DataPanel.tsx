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

const demoData: DataPoint[] = [
  {
    id: 'temperature',
    name: 'Sea Surface Temperature',
    value: 28.5,
    unit: 'C',
    trend: 'up',
    icon: Thermometer,
    color: 'text-red-400',
  },
  {
    id: 'salinity',
    name: 'Salinity',
    value: 35.2,
    unit: 'PSU',
    trend: 'stable',
    icon: Droplets,
    color: 'text-blue-400',
  },
  {
    id: 'current',
    name: 'Current Speed',
    value: 1.8,
    unit: 'm/s',
    trend: 'down',
    icon: Navigation,
    color: 'text-cyan-400',
  },
];

export default function DataPanel({ selectedRegion, onClose, className }: DataPanelProps) {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'argo', label: 'ARGO Floats' },
    { id: 'historical', label: 'Historical' },
  ];

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-4 h-4 text-green-400" />;
      case 'down': return <TrendingUp className="w-4 h-4 text-red-400 rotate-180" />;
      default: return <div className="w-4 h-4 bg-yellow-400 rounded-full" />;
    }
  };

  if (!selectedRegion) return null;

  return (
    <AnimatePresence>
      <motion.div
        className={`fixed top-24 right-4 z-40 w-80 max-h-[80vh] ${className}`}
        initial={{ x: 400, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: 400, opacity: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      >
        <Card className="border border-border/50 bg-card/95 backdrop-blur-md overflow-hidden">
          <CardHeader className="relative pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-semibold">
                {selectedRegion.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </CardTitle>
              <Button
                onClick={onClose}
                variant="ghost"
                size="sm"
                className="w-8 h-8 p-0 rounded-md"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>

            <div className="flex gap-1 mt-3">
              {tabs.map((tab) => (
                <Button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  variant={activeTab === tab.id ? 'default' : 'ghost'}
                  size="sm"
                  className="h-7 text-xs px-3"
                >
                  {tab.label}
                </Button>
              ))}
            </div>
          </CardHeader>

          <CardContent className="space-y-3 max-h-96 overflow-y-auto scrollbar-hide">
            <AnimatePresence mode="wait">
              {activeTab === 'overview' && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-3"
                >
                  {demoData.map((dataPoint) => {
                    const Icon = dataPoint.icon;
                    return (
                      <div
                        key={dataPoint.id}
                        className="p-3 rounded-md border border-border/40 bg-muted/30 hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-md bg-muted flex items-center justify-center">
                              <Icon className={`w-4 h-4 ${dataPoint.color}`} />
                            </div>
                            <div>
                              <h4 className="font-medium text-sm">{dataPoint.name}</h4>
                              <div className="flex items-center gap-2 mt-0.5">
                                <span className="text-xl font-semibold">{dataPoint.value}</span>
                                <span className="text-sm text-muted-foreground">{dataPoint.unit}</span>
                              </div>
                            </div>
                          </div>
                          {getTrendIcon(dataPoint.trend)}
                        </div>
                      </div>
                    );
                  })}
                </motion.div>
              )}

              {activeTab === 'argo' && (
                <motion.div
                  key="argo"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-3"
                >
                  <div className="p-3 rounded-md border border-border/40 bg-muted/30">
                    <h4 className="font-semibold text-sm mb-2">Active ARGO Floats</h4>
                    <div className="grid grid-cols-2 gap-3">
                      {[5901, 5902, 5903, 5904].map((id) => (
                        <div key={id} className="text-center p-2 rounded-md bg-muted/50">
                          <div className="w-10 h-10 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-1">
                            <div className="w-2.5 h-2.5 bg-primary rounded-full" />
                          </div>
                          <p className="text-xs font-medium">Float {id}</p>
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
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-3"
                >
                  <div className="p-3 rounded-md border border-border/40 bg-muted/30">
                    <h4 className="font-semibold text-sm mb-3">30-Day Trends</h4>
                    <div className="space-y-3">
                      {demoData.map((data) => (
                        <div key={data.id} className="flex items-center justify-between">
                          <span className="text-sm">{data.name}</span>
                          <div className="flex items-center gap-2">
                            <div className="w-20 h-1.5 bg-muted rounded-full overflow-hidden">
                              <div
                                className="h-full rounded-full bg-primary/60"
                                style={{ width: `${Math.min(100, data.value * 3)}%` }}
                              />
                            </div>
                            <span className="text-xs text-muted-foreground w-10 text-right">
                              {data.trend === 'up' ? '+' : data.trend === 'down' ? '-' : ''}
                              {(Math.random() * 10 + 1).toFixed(1)}%
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex gap-2 pt-3 border-t border-border/30">
              <Button variant="outline" size="sm" className="flex-1 h-8 text-xs">
                <Download className="w-3.5 h-3.5 mr-1.5" />
                Export
              </Button>
              <Button variant="outline" size="sm" className="flex-1 h-8 text-xs">
                <Share2 className="w-3.5 h-3.5 mr-1.5" />
                Share
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </AnimatePresence>
  );
}
