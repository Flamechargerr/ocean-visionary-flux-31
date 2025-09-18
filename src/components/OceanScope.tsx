import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Waves, Zap } from 'lucide-react';
import EarthCanvas from './EarthCanvas';
import FloatingSearch from './FloatingSearch';
import FloatingNavigation from './FloatingNavigation';
import DataPanel from './DataPanel';
import ARGOFloatManager from './ARGOFloatManager';
import FloatChatAI from './FloatChatAI';
import LiveDataStream from './LiveDataStream';
import OceanAnalytics from './OceanAnalytics';
import StatusHeader from './StatusHeader';
import OceanInsightsDashboard from './OceanInsightsDashboard';
import { useToast } from '@/hooks/use-toast';

export default function OceanScope() {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState('explore');
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [showFloatManager, setShowFloatManager] = useState(false);
  const [showLiveData, setShowLiveData] = useState(true);
  const [showInsightsDashboard, setShowInsightsDashboard] = useState(false);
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

  const handleSectionChange = (section: string) => {
    setActiveSection(section);
    
    // Handle section-specific functionality
    switch (section) {
      case 'data':
        setShowAnalytics(true);
        setShowLiveData(true);
        setShowFloatManager(true);
        setShowInsightsDashboard(true);
        toast({
          title: "🔬 Advanced Analytics Suite",
          description: "Full ocean intelligence platform activated",
        });
        break;
      case 'explore':
        setShowAnalytics(false);
        setShowLiveData(true);
        setShowFloatManager(false);
        setShowInsightsDashboard(false);
        break;
      case 'home':
        setShowAnalytics(false);
        setShowLiveData(true);
        setShowFloatManager(false);
        setShowInsightsDashboard(false);
        break;
      case 'about':
        toast({
          title: "🌊 OceanScope Platform",
          description: "Advanced ocean data visualization and analysis system for Smart India Hackathon 2025",
        });
        break;
      case 'settings':
        toast({
          title: "⚙️ System Configuration",
          description: "Platform settings and preferences",
        });
        break;
      default:
        break;
    }
  };

  const handleToggleAnalytics = () => {
    setShowAnalytics(!showAnalytics);
    if (!showAnalytics) {
      setActiveSection('data');
      setShowInsightsDashboard(true);
    }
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
            className="text-8xl font-bold holo-text mb-6"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            🌊 OceanScope
          </motion.h1>
          
          <motion.p
            className="text-2xl text-muted-foreground mb-2"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            Advanced Ocean Data Intelligence Platform
          </motion.p>
          
          <motion.p
            className="text-lg text-primary font-semibold"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            Smart India Hackathon 2025 • Team Innovation
          </motion.p>
          
          <motion.div
            className="mt-8 space-y-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.5 }}
          >
            <div className="flex items-center justify-center gap-3">
              <Zap className="w-5 h-5 text-warning animate-pulse" />
              <span className="text-lg text-muted-foreground">
                Initializing Ocean Intelligence Systems...
              </span>
            </div>
            
            <div className="flex items-center justify-center gap-8 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                <span>ARGO Network: 4,247 floats</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse" />
                <span>Satellite Integration: Active</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse" />
                <span>AI Engine: Ready</span>
              </div>
            </div>
            
            <div className="text-center text-xs text-muted-foreground mt-4">
              <p>🚀 Powered by cutting-edge ocean science and AI technology</p>
              <p>🌍 Real-time data from 47 ocean regions worldwide</p>
            </div>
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

      {/* Status Header */}
      <StatusHeader 
        onToggleAnalytics={handleToggleAnalytics}
        showAnalytics={showAnalytics}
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
        onSectionChange={handleSectionChange}
      />

      {/* Floating Search */}
      <FloatingSearch
        onSearch={handleSearch}
        onRegionFilter={handleRegionFilter}
      />

      {/* Ocean Analytics Panel */}
      <AnimatePresence>
        {showAnalytics && (
          <OceanAnalytics 
            isVisible={showAnalytics}
          />
        )}
      </AnimatePresence>

      {/* Live Data Stream */}
      <AnimatePresence>
        {showLiveData && (
          <LiveDataStream />
        )}
      </AnimatePresence>

      {/* ARGO Float Manager */}
      <AnimatePresence>
        {showFloatManager && (
          <ARGOFloatManager 
            selectedRegion={selectedRegion}
          />
        )}
      </AnimatePresence>

      {/* AI Chat Assistant */}
      <FloatChatAI />

      {/* Ocean Insights AI Dashboard */}
      <OceanInsightsDashboard
        isVisible={showInsightsDashboard}
        onClose={() => setShowInsightsDashboard(false)}
        selectedRegion={selectedRegion}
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

      {/* Quick Access Instructions */}
      <AnimatePresence>
        {activeSection === 'explore' && !selectedRegion && !showAnalytics && (
          <motion.div
            className="fixed bottom-8 right-8 z-40 max-w-xs"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ delay: 3, duration: 0.8 }}
          >
            <div className="glass-panel p-4 rounded-xl hover-lift">
              <h4 className="font-semibold mb-2 text-sm holo-text">🌊 Quick Start</h4>
              <ul className="text-xs text-muted-foreground space-y-1">
                <li>• 🖱️ Click ocean regions for live data</li>
                <li>• 🔍 Search specific measurements</li>
                <li>• 🌍 Drag to rotate, scroll to zoom</li>
                <li>• 📊 Toggle Analytics for insights</li>
                <li>• 🤖 Chat with AI for assistance</li>
              </ul>
              <div className="mt-3 pt-3 border-t border-border/50 flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-xs text-green-400 font-semibold">System Ready</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Advanced Features Indicator */}
      <motion.div
        className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-30"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 4, duration: 0.8 }}
      >
        <div className="glass-panel px-6 py-3 rounded-full">
          <div className="flex items-center gap-6 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-muted-foreground">Real-time Ocean Data</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-muted-foreground">4,247 ARGO Floats Active</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
              <span className="text-muted-foreground">AI Assistant Ready</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              <span className="text-muted-foreground">47 Regions Monitored</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}