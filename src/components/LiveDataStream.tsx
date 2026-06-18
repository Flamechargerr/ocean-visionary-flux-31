import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity,
  Thermometer,
  Waves,
  Gauge,
  Database,
  TrendingUp,
  Wifi,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface StreamData {
  id: string;
  type: 'temperature' | 'salinity' | 'current' | 'pressure';
  value: number;
  unit: string;
  timestamp: string;
  source: string;
  quality: 'excellent' | 'good' | 'fair' | 'poor';
  location: { lat: number; lon: number; region: string };
}

interface LiveDataStreamProps {
  className?: string;
}

const typeIcons: Record<string, React.ElementType> = {
  temperature: Thermometer,
  salinity: Waves,
  current: Waves,
  pressure: Gauge,
};

const typeLabels: Record<string, string> = {
  temperature: 'Temperature',
  salinity: 'Salinity',
  current: 'Current',
  pressure: 'Pressure',
};

const typeColors: Record<string, string> = {
  temperature: 'text-red-400',
  salinity: 'text-blue-400',
  current: 'text-cyan-400',
  pressure: 'text-yellow-400',
};

const qualityColors: Record<string, string> = {
  excellent: 'text-green-400',
  good: 'text-blue-400',
  fair: 'text-yellow-400',
  poor: 'text-red-400',
};

const regions = ['Arabian Sea', 'Indian Ocean', 'Pacific Ocean', 'Atlantic Ocean'];

export default function LiveDataStream({ className }: LiveDataStreamProps) {
  const [streamData, setStreamData] = useState<StreamData[]>([]);
  const [dataCount] = useState(7834);

  useEffect(() => {
    const interval = setInterval(() => {
      const types: Array<'temperature' | 'salinity' | 'current' | 'pressure'> = ['temperature', 'salinity', 'current', 'pressure'];
      const units = ['C', 'PSU', 'm/s', 'dbar'];
      const qualities: Array<'excellent' | 'good' | 'fair'> = ['excellent', 'good', 'fair'];
      const typeIndex = Math.floor(Math.random() * 4);

      const newData: StreamData = {
        id: Math.random().toString(36).substr(2, 9),
        type: types[typeIndex],
        value: Math.random() * 50 + 10,
        unit: units[typeIndex],
        timestamp: new Date().toISOString(),
        source: `ARGO_${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
        quality: qualities[Math.floor(Math.random() * 3)],
        location: {
          lat: Math.random() * 60 - 30,
          lon: Math.random() * 360 - 180,
          region: regions[Math.floor(Math.random() * 4)],
        },
      };

      setStreamData((prev) => [newData, ...prev.slice(0, 14)]);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      className={`fixed top-24 right-4 w-72 max-h-[80vh] z-30 ${className}`}
      initial={{ x: 400, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 0.6, duration: 0.5, ease: 'easeOut' }}
    >
      <Card className="border border-border/50 bg-card/95 backdrop-blur-md overflow-hidden">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <Activity className="w-4 h-4 text-primary" />
              Live Ocean Data
            </CardTitle>
            <Badge variant="outline" className="text-xs">
              <Wifi className="w-3 h-3 mr-1 text-green-400" />
              Connected
            </Badge>
          </div>

          <div className="flex items-center gap-4 text-sm mt-2">
            <div className="flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5 text-muted-foreground" />
              <span className="text-muted-foreground">Total:</span>
              <span className="font-mono font-medium">{dataCount.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-muted-foreground" />
              <span className="text-muted-foreground">Rate:</span>
              <span className="font-mono font-medium">0.3/sec</span>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <div className="max-h-80 overflow-y-auto scrollbar-hide">
            <AnimatePresence>
              {streamData.map((data) => {
                const Icon = typeIcons[data.type] || Activity;
                return (
                  <motion.div
                    key={data.id}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.25 }}
                    className="p-3 border-b border-border/20 hover:bg-muted/30 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <Icon className={`w-4 h-4 ${typeColors[data.type]}`} />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-sm capitalize">{typeLabels[data.type]}</span>
                            <Badge variant="outline" className={`text-xs ${qualityColors[data.quality]}`}>
                              {data.quality}
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground">{data.location.region}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-mono text-base font-semibold">
                          {data.value.toFixed(1)}
                          <span className="text-sm text-muted-foreground ml-1">{data.unit}</span>
                        </div>
                        <p className="text-xs text-muted-foreground">{data.source}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>
                        {data.location.lat.toFixed(2)}N, {data.location.lon.toFixed(2)}E
                      </span>
                      <span>
                        {new Date(data.timestamp).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                          second: '2-digit',
                        })}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          <div className="p-3 bg-muted/20 border-t border-border/20">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Data quality</span>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full" />
                  <span>87%</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                  <span>11%</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full" />
                  <span>2%</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
