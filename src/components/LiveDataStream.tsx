import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Thermometer, Waves, Gauge, Database } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StreamData {
  id: string;
  type: 'temperature' | 'salinity' | 'current' | 'pressure';
  value: number;
  unit: string;
  timestamp: string;
  source: string;
  quality: 'excellent' | 'good' | 'fair';
  location: { lat: number; lon: number; region: string };
}

interface LiveDataStreamProps {
  className?: string;
  offsetForPanel?: boolean;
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

const regions = ['Arabian Sea', 'Indian Ocean', 'Pacific Ocean', 'Atlantic Ocean'];

export default function LiveDataStream({ className, offsetForPanel }: LiveDataStreamProps) {
  const [streamData, setStreamData] = useState<StreamData[]>([]);

  useEffect(() => {
    const types: Array<'temperature' | 'salinity' | 'current' | 'pressure'> = ['temperature', 'salinity', 'current', 'pressure'];
    const units = ['°C', 'PSU', 'm/s', 'dbar'];
    const qualities: Array<'excellent' | 'good' | 'fair'> = ['excellent', 'good', 'fair'];

    const interval = setInterval(() => {
      const typeIndex = Math.floor(Math.random() * 4);
      const newData: StreamData = {
        id: Math.random().toString(36).slice(2, 9),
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
      setStreamData((prev) => [newData, ...prev.slice(0, 11)]);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.aside
      className={cn(
        'fixed top-[4.5rem] z-30 w-72 max-h-[calc(100vh-8rem)]',
        offsetForPanel ? 'right-[21rem]' : 'right-5',
        className
      )}
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 16 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="glass-panel flex flex-col overflow-hidden rounded-xl">
        <div className="panel-header">
          <div>
            <p className="panel-title flex items-center gap-2">
              <Activity className="h-3.5 w-3.5 text-primary" strokeWidth={1.75} />
              Live feed
            </p>
            <p className="panel-subtitle">Real-time ARGO telemetry</p>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span className="status-dot status-dot--live" />
            <span className="font-mono-data">0.3/s</span>
          </div>
        </div>

        <div className="flex items-center gap-3 border-b border-border/40 px-4 py-2 text-xs text-muted-foreground">
          <Database className="h-3.5 w-3.5" strokeWidth={1.75} />
          <span>7,834 records indexed</span>
        </div>

        <div className="flex-1 overflow-y-auto scrollbar-refined">
          <AnimatePresence initial={false}>
            {streamData.map((data) => {
              const Icon = typeIcons[data.type] || Activity;
              return (
                <motion.div
                  key={data.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="border-b border-border/30 px-4 py-3 transition-colors hover:bg-muted/20"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" strokeWidth={1.75} />
                      <div className="min-w-0">
                        <p className="text-sm font-medium truncate">{typeLabels[data.type]}</p>
                        <p className="text-xs text-muted-foreground truncate">{data.location.region}</p>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-mono-data text-sm font-medium">
                        {data.value.toFixed(1)}
                        <span className="ml-0.5 text-xs text-muted-foreground">{data.unit}</span>
                      </p>
                      <p className="font-mono-data text-[10px] text-muted-foreground">{data.source}</p>
                    </div>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between text-[10px] text-muted-foreground/70 font-mono-data">
                    <span>{data.location.lat.toFixed(1)}°N {data.location.lon.toFixed(1)}°E</span>
                    <span>{new Date(data.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {streamData.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Activity className="h-5 w-5 text-muted-foreground/40 mb-2" />
              <p className="text-xs text-muted-foreground">Awaiting telemetry…</p>
            </div>
          )}
        </div>
      </div>
    </motion.aside>
  );
}
