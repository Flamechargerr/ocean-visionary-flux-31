import React, { useState } from 'react';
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
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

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
  let rng = 42;
  const rand = () => {
    rng = (rng * 16807) % 2147483647;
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

const statusColors: Record<string, string> = {
  active: 'bg-success',
  inactive: 'bg-destructive',
  maintenance: 'bg-warning',
  drift: 'bg-primary',
};

export default function ARGOFloatManager({ selectedRegion, className }: ARGOFloatManagerProps) {
  const [floats] = useState<ARGOFloat[]>(() => generateStaticFloats());
  const [selectedFloat, setSelectedFloat] = useState<ARGOFloat | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');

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
    <motion.aside
      className={cn('fixed bottom-[4.5rem] left-5 z-20 w-80 max-h-[420px]', className)}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="glass-panel flex flex-col overflow-hidden rounded-xl">
        <div className="panel-header">
          <div>
            <p className="panel-title flex items-center gap-2">
              <Navigation2 className="h-3.5 w-3.5 text-primary" strokeWidth={1.75} />
              ARGO Floats
            </p>
            <p className="panel-subtitle">{filteredFloats.length} of {floats.length} visible</p>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-1 border-b border-border/40 px-3 pb-3">
          {Object.entries(statusCounts).map(([status, count]) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilterStatus(filterStatus === status ? 'all' : status)}
              className={cn(
                'rounded-md py-2 text-center transition-colors',
                filterStatus === status ? 'bg-muted' : 'hover:bg-muted/40'
              )}
            >
              <span className={cn('mx-auto mb-1 block h-1.5 w-1.5 rounded-full', statusColors[status])} />
              <span className="font-mono-data text-xs font-medium">{count}</span>
              <span className="block text-[10px] capitalize text-muted-foreground">{status}</span>
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto scrollbar-refined">
          {filteredFloats.map((float) => {
            const TrendIcon = float.trend === 'up' ? TrendingUp : float.trend === 'down' ? TrendingDown : Minus;
            const isExpanded = selectedFloat?.id === float.id;

            return (
              <div
                key={float.id}
                className="border-b border-border/30 px-4 py-3 transition-colors hover:bg-muted/20 cursor-pointer"
                onClick={() => setSelectedFloat(isExpanded ? null : float)}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className={cn('status-dot', statusColors[float.status])} />
                    <span className="font-mono-data text-sm font-medium">{float.wmoid}</span>
                    <span className="text-[10px] capitalize text-muted-foreground">{float.status}</span>
                  </div>
                  <TrendIcon className={cn(
                    'h-3.5 w-3.5',
                    float.trend === 'up' ? 'text-success' : float.trend === 'down' ? 'text-danger' : 'text-muted-foreground'
                  )} />
                </div>

                <div className="grid grid-cols-3 gap-2 font-mono-data text-xs text-muted-foreground mb-2">
                  <span>{float.temperature.toFixed(1)}°C</span>
                  <span>{float.salinity.toFixed(1)} PSU</span>
                  <span>{float.pressure.toFixed(0)} dbar</span>
                </div>

                <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {float.lat.toFixed(1)}°N
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {float.lastUpdate.toLocaleDateString()}
                  </span>
                </div>

                <div className="mt-2 flex items-center gap-2">
                  <Progress value={float.batteryLevel} className="h-0.5 flex-1" />
                  <span className="font-mono-data text-[10px] text-muted-foreground">{float.batteryLevel.toFixed(0)}%</span>
                </div>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-3 pt-3 border-t border-border/30 grid grid-cols-2 gap-2 text-xs mb-3">
                        <div><span className="text-muted-foreground">Region</span><p className="font-medium">{float.region}</p></div>
                        <div><span className="text-muted-foreground">Depth</span><p className="font-medium">{float.depth.toFixed(0)}m</p></div>
                        <div><span className="text-muted-foreground">Profiles</span><p className="font-medium">{float.profileCount}</p></div>
                        <div><span className="text-muted-foreground">Quality</span><p className="font-medium capitalize">{float.dataQuality}</p></div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="flex-1 h-7 text-xs">
                          <Eye className="mr-1 h-3 w-3" /> View
                        </Button>
                        <Button size="sm" variant="outline" className="h-7 w-7 p-0"><Download className="h-3 w-3" /></Button>
                        <Button size="sm" variant="outline" className="h-7 w-7 p-0"><Share2 className="h-3 w-3" /></Button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </motion.aside>
  );
}
