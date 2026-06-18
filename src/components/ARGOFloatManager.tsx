import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Navigation2,
  Thermometer,
  Droplets,
  Activity,
  MapPin,
  Calendar,
  TrendingUp,
  TrendingDown,
  Minus,
  Eye,
  Download,
  Share2,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

interface ARGOFloat {
  id: string;
  wmoid: string;
  lat: number;
  lon: number;
  temperature: number;
  salinity: number;
  pressure: number;
  batteryLevel: number;
  status: 'active' | 'inactive' | 'maintenance' | 'drift';
  lastUpdate: Date;
  region: string;
  depth: number;
  profileCount: number;
  dataQuality: 'excellent' | 'good' | 'fair' | 'poor';
  trend: 'up' | 'down' | 'stable';
  deploymentDate: Date;
}

interface ARGOFloatManagerProps {
  selectedRegion: string | null;
  className?: string;
}

const regions = ['Arabian Sea', 'Indian Ocean', 'Pacific Ocean', 'Atlantic Ocean'];
const statuses: Array<ARGOFloat['status']> = ['active', 'inactive', 'maintenance', 'drift'];
const qualities: Array<ARGOFloat['dataQuality']> = ['excellent', 'good', 'fair', 'poor'];
const trends: Array<ARGOFloat['trend']> = ['up', 'down', 'stable'];

function generateStaticFloats(): ARGOFloat[] {
  const seed = 42;
  let rng = seed;
  const rand = () => {
    rng = (rng * 16807 + 0) % 2147483647;
    return (rng - 1) / 2147483646;
  };

  return Array.from({ length: 12 }, (_, i) => ({
    id: `argo_${i + 1}`,
    wmoid: `590${(1000 + i).toString().slice(-3)}`,
    lat: rand() * 60 - 30,
    lon: rand() * 360 - 180,
    temperature: rand() * 20 + 15,
    salinity: rand() * 5 + 33,
    pressure: rand() * 2000 + 10,
    batteryLevel: rand() * 100,
    status: statuses[Math.floor(rand() * statuses.length)],
    lastUpdate: new Date(Date.now() - rand() * 86400000 * 7),
    region: regions[Math.floor(rand() * regions.length)],
    depth: rand() * 2000,
    profileCount: Math.floor(rand() * 500) + 50,
    dataQuality: qualities[Math.floor(rand() * qualities.length)],
    trend: trends[Math.floor(rand() * trends.length)],
    deploymentDate: new Date(Date.now() - rand() * 86400000 * 365 * 3),
  }));
}

export default function ARGOFloatManager({ selectedRegion, className }: ARGOFloatManagerProps) {
  const [floats] = useState<ARGOFloat[]>(() => generateStaticFloats());
  const [selectedFloat, setSelectedFloat] = useState<ARGOFloat | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-400';
      case 'inactive': return 'text-red-400';
      case 'maintenance': return 'text-yellow-400';
      case 'drift': return 'text-blue-400';
      default: return 'text-gray-400';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return CheckCircle;
      case 'inactive': return XCircle;
      case 'maintenance': return AlertTriangle;
      case 'drift': return Navigation2;
      default: return Clock;
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return TrendingUp;
      case 'down': return TrendingDown;
      default: return Minus;
    }
  };

  const getQualityColor = (quality: string) => {
    switch (quality) {
      case 'excellent': return 'text-green-400';
      case 'good': return 'text-blue-400';
      case 'fair': return 'text-yellow-400';
      case 'poor': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const getBatteryColor = (level: number) => {
    if (level > 70) return 'text-green-400';
    if (level > 30) return 'text-yellow-400';
    return 'text-red-400';
  };

  const filteredFloats = floats.filter((float) => {
    if (filterStatus !== 'all' && float.status !== filterStatus) return false;
    if (selectedRegion && float.region !== selectedRegion.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase())) return false;
    return true;
  });

  const statusCounts = {
    active: floats.filter((f) => f.status === 'active').length,
    inactive: floats.filter((f) => f.status === 'inactive').length,
    maintenance: floats.filter((f) => f.status === 'maintenance').length,
    drift: floats.filter((f) => f.status === 'drift').length,
  };

  return (
    <motion.div
      className={`fixed bottom-6 right-4 w-80 max-h-[600px] z-20 ${className}`}
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 100, opacity: 0 }}
      transition={{ delay: 0.8, duration: 0.5, ease: 'easeOut' }}
    >
      <Card className="border border-border/50 bg-card/95 backdrop-blur-md overflow-hidden">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <Navigation2 className="w-4 h-4 text-primary" />
              ARGO Floats
            </CardTitle>
            <Badge variant="outline" className="text-xs">
              {filteredFloats.length} / {floats.length}
            </Badge>
          </div>

          <div className="grid grid-cols-4 gap-1.5 mt-3">
            {Object.entries(statusCounts).map(([status, count]) => {
              const Icon = getStatusIcon(status);
              return (
                <Button
                  key={status}
                  onClick={() => setFilterStatus(filterStatus === status ? 'all' : status)}
                  variant="outline"
                  size="sm"
                  className={`h-auto py-2 px-1 ${filterStatus === status ? 'border-primary/50 bg-primary/10' : ''}`}
                >
                  <div className="flex flex-col items-center gap-1">
                    <Icon className={`w-3.5 h-3.5 ${getStatusColor(status)}`} />
                    <span className="text-xs font-semibold">{count}</span>
                    <span className="text-[10px] text-muted-foreground capitalize">{status}</span>
                  </div>
                </Button>
              );
            })}
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <div className="max-h-96 overflow-y-auto scrollbar-hide">
            <AnimatePresence>
              {filteredFloats.map((float, index) => {
                const StatusIcon = getStatusIcon(float.status);
                const TrendIcon = getTrendIcon(float.trend);

                return (
                  <motion.div
                    key={float.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ delay: index * 0.03, duration: 0.2 }}
                    className="p-3 border-b border-border/20 hover:bg-muted/30 transition-colors cursor-pointer"
                    onClick={() => setSelectedFloat(selectedFloat?.id === float.id ? null : float)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${
                          float.status === 'active' ? 'bg-green-400' :
                          float.status === 'inactive' ? 'bg-red-400' :
                          float.status === 'maintenance' ? 'bg-yellow-400' : 'bg-blue-400'
                        }`} />
                        <h4 className="font-medium text-sm">{float.wmoid}</h4>
                        <Badge variant="outline" className={`text-xs ${getStatusColor(float.status)}`}>
                          <StatusIcon className="w-3 h-3 mr-1" />
                          {float.status}
                        </Badge>
                      </div>
                      <TrendIcon className={`w-4 h-4 ${
                        float.trend === 'up' ? 'text-green-400' :
                        float.trend === 'down' ? 'text-red-400' : 'text-gray-400'
                      }`} />
                    </div>

                    <div className="grid grid-cols-3 gap-2 mb-2 text-xs">
                      <div className="flex items-center gap-1">
                        <Thermometer className="w-3 h-3 text-red-400" />
                        <span className="font-mono">{float.temperature.toFixed(1)}C</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Droplets className="w-3 h-3 text-blue-400" />
                        <span className="font-mono">{float.salinity.toFixed(1)} PSU</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Activity className="w-3 h-3 text-green-400" />
                        <span className="font-mono">{float.pressure.toFixed(0)} dbar</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {float.lat.toFixed(2)}N, {float.lon.toFixed(2)}E
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {float.lastUpdate.toLocaleDateString()}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">Battery:</span>
                        <div className="flex-1 min-w-[50px]">
                          <Progress value={float.batteryLevel} className="h-1.5" />
                        </div>
                        <span className={`text-xs font-mono ${getBatteryColor(float.batteryLevel)}`}>
                          {float.batteryLevel.toFixed(0)}%
                        </span>
                      </div>
                      <Badge variant="outline" className={`text-xs ${getQualityColor(float.dataQuality)}`}>
                        {float.dataQuality}
                      </Badge>
                    </div>

                    <AnimatePresence>
                      {selectedFloat?.id === float.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="mt-3 pt-3 border-t border-border/20 overflow-hidden"
                        >
                          <div className="grid grid-cols-2 gap-2 text-xs mb-3">
                            <div>
                              <span className="text-muted-foreground">Region:</span>
                              <p className="font-medium">{float.region}</p>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Depth:</span>
                              <p className="font-medium">{float.depth.toFixed(0)}m</p>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Profiles:</span>
                              <p className="font-medium">{float.profileCount}</p>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Deployed:</span>
                              <p className="font-medium">{float.deploymentDate.toLocaleDateString()}</p>
                            </div>
                          </div>

                          <div className="flex gap-2">
                            <Button size="sm" variant="outline" className="flex-1 h-7 text-xs">
                              <Eye className="w-3 h-3 mr-1" />
                              View
                            </Button>
                            <Button size="sm" variant="outline" className="h-7 w-7 p-0">
                              <Download className="w-3 h-3" />
                            </Button>
                            <Button size="sm" variant="outline" className="h-7 w-7 p-0">
                              <Share2 className="w-3 h-3" />
                            </Button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
