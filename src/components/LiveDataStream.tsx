import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Wifi, Zap, Database, TrendingUp, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface LiveDataStreamProps {
  className?: string;
}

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

export default function LiveDataStream({ className }: LiveDataStreamProps) {
  const [streamData, setStreamData] = useState<StreamData[]>([]);
  const [isStreaming, setIsStreaming] = useState(true);
  const [dataCount, setDataCount] = useState(7834);

  // Simulate real-time data streaming
  useEffect(() => {
    if (!isStreaming) return;

    const interval = setInterval(() => {
      const newData: StreamData = {
        id: Math.random().toString(36).substr(2, 9),
        type: ['temperature', 'salinity', 'current', 'pressure'][Math.floor(Math.random() * 4)] as any,
        value: Math.random() * 50 + 10,
        unit: ['°C', 'PSU', 'm/s', 'dbar'][Math.floor(Math.random() * 4)],
        timestamp: new Date().toISOString(),
        source: `ARGO_${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
        quality: ['excellent', 'good', 'fair'][Math.floor(Math.random() * 3)] as any,
        location: {
          lat: Math.random() * 60 - 30,
          lon: Math.random() * 360 - 180,
          region: ['Arabian Sea', 'Indian Ocean', 'Pacific Ocean', 'Atlantic Ocean'][Math.floor(Math.random() * 4)]
        }
      };

      setStreamData(prev => [newData, ...prev.slice(0, 19)]); // Keep last 20
      setDataCount(prev => prev + 1);
    }, 2000);

    return () => clearInterval(interval);
  }, [isStreaming]);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'temperature': return '🌡️';
      case 'salinity': return '🧂';
      case 'current': return '🌊';
      case 'pressure': return '📊';
      default: return '📡';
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

  return (
    <motion.div
      className={`fixed top-8 right-8 w-80 max-h-96 z-40 ${className}`}
      initial={{ x: 400, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 1.5, duration: 0.8, ease: "easeOut" }}
    >
      <Card className="glass-intense overflow-hidden">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-bold holo-text flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary animate-pulse" />
              Live Ocean Data
            </CardTitle>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="glass-panel">
                <Wifi className="w-3 h-3 mr-1 text-green-400" />
                Streaming
              </Badge>
            </div>
          </div>
          
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <Database className="w-4 h-4 text-primary" />
              <span className="text-muted-foreground">Total:</span>
              <span className="font-mono font-semibold">{dataCount.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-1">
              <TrendingUp className="w-4 h-4 text-secondary" />
              <span className="text-muted-foreground">Rate:</span>
              <span className="font-mono font-semibold">2.1/sec</span>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <div className="max-h-80 overflow-y-auto scrollbar-hide">
            <AnimatePresence>
              {streamData.map((data, index) => (
                <motion.div
                  key={data.id}
                  initial={{ opacity: 0, y: -20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 20, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="p-3 border-b border-border/30 hover:bg-card/20 transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{getTypeIcon(data.type)}</span>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-sm capitalize">{data.type}</span>
                          <Badge 
                            variant="outline" 
                            className={`text-xs ${getQualityColor(data.quality)}`}
                          >
                            {data.quality}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">{data.location.region}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono text-lg font-bold">
                        {data.value.toFixed(1)}<span className="text-sm text-muted-foreground ml-1">{data.unit}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{data.source}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>
                      {data.location.lat.toFixed(2)}°N, {data.location.lon.toFixed(2)}°E
                    </span>
                    <span>
                      {new Date(data.timestamp).toLocaleTimeString([], { 
                        hour: '2-digit', 
                        minute: '2-digit',
                        second: '2-digit'
                      })}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          
          {/* Data Quality Summary */}
          <div className="p-3 bg-card/30 border-t border-border/50">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Data Quality Distribution</span>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span>87%</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                  <span>11%</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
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