import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Waves, Zap } from 'lucide-react';
import EarthCanvas from './EarthCanvas';
import FloatingSearch from './FloatingSearch';
import FloatingNavigation from './FloatingNavigation';
import DataPanel from './DataPanel';
import { useToast } from '@/hooks/use-toast';

export default function OceanScope() {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState('explore');
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const { toast } = useToast();

  // Simulate initial loading for dramatic effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleRegionSelect = (region: string) => {
    setSelectedRegion(region);
    toast({
      title: "Region Selected",
      description: `Exploring ${region.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())} data...`,
    });
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    toast({
      title: "Searching Ocean Data",
      description: `Finding results for "${query}"...`,
    });
  };

  const handleRegionFilter = (region: string) => {
    setSelectedRegion(region);
    handleRegionSelect(region);
  };

  const handleCloseDataPanel = () => {
    setSelectedRegion(null);
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-background flex items-center justify-center overflow-hidden">
        <div className="particle-field absolute inset-0 opacity-50" />
        
        <motion.div
          className="text-center z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <motion.div
            className="relative mb-8"
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          >
            <div className="w-24 h-24 mx-auto relative">
              <div className="absolute inset-0 border-4 border-primary/30 rounded-full" />
              <div className="absolute inset-2 border-4 border-secondary/50 rounded-full" />
              <div className="absolute inset-4 border-4 border-accent rounded-full" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Waves className="w-8 h-8 text-primary animate-pulse" />
              </div>
            </div>
          </motion.div>
          
          <motion.h1
            className="text-6xl font-bold holo-text mb-4"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            OceanScope
          </motion.h1>
          
          <motion.p
            className="text-xl text-muted-foreground"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            Initializing oceanic exploration systems...
          </motion.p>
          
          <motion.div
            className="mt-8 flex items-center justify-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.5 }}
          >
            <Zap className="w-5 h-5 text-warning animate-pulse" />
            <span className="text-sm text-muted-foreground">
              Loading Earth systems...
            </span>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-background overflow-hidden">
      {/* Particle Background */}
      <div className="absolute inset-0 particle-field opacity-40" />
      
      {/* Aurora Background Effect */}
      <motion.div
        className="absolute inset-0 aurora-bg opacity-5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.05 }}
        transition={{ duration: 2 }}
      />

      {/* Main Earth Canvas */}
      <EarthCanvas
        onRegionSelect={handleRegionSelect}
        selectedRegion={selectedRegion}
        className="absolute inset-0"
      />

      {/* Floating Navigation */}
      <FloatingNavigation
        activeSection={activeSection}
        onSectionChange={setActiveSection}
      />

      {/* Floating Search */}
      <FloatingSearch
        onSearch={handleSearch}
        onRegionFilter={handleRegionFilter}
      />

      {/* Data Panel */}
      <AnimatePresence>
        {selectedRegion && (
          <DataPanel
            selectedRegion={selectedRegion}
            onClose={handleCloseDataPanel}
          />
        )}
      </AnimatePresence>

      {/* Branding */}
      <motion.div
        className="fixed top-8 right-8 z-40"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
      >
        <div className="glass-panel px-6 py-3 rounded-full">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
              <Waves className="w-4 h-4 text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-sm holo-text">OceanScope</h3>
              <p className="text-xs text-muted-foreground">v2.0 Beta</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Instructions Overlay */}
      <motion.div
        className="fixed bottom-8 right-8 z-40 max-w-xs"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3, duration: 0.8 }}
      >
        <div className="glass-panel p-4 rounded-xl">
          <h4 className="font-semibold mb-2 text-sm">Getting Started</h4>
          <ul className="text-xs text-muted-foreground space-y-1">
            <li>• Click on ocean regions to explore data</li>
            <li>• Use search to find specific measurements</li>
            <li>• Drag to rotate, scroll to zoom Earth</li>
            <li>• Filter by region for targeted analysis</li>
          </ul>
        </div>
      </motion.div>

      {/* Performance Stats (Dev) */}
      <motion.div
        className="fixed top-8 left-1/2 transform -translate-x-1/2 z-30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4, duration: 0.5 }}
      >
        <div className="glass-panel px-4 py-2 rounded-lg">
          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-muted-foreground">Real-time Ocean Data</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-muted-foreground">4,247 ARGO Floats Active</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}