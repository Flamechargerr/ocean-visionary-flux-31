import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useToast } from '@/hooks/use-toast';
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

/* Spring transition constants for taste-skill consistency */
const springTransition = {
  type: 'spring' as const,
  stiffness: 300,
  damping: 30,
};

const smoothTransition = {
  duration: 0.4,
  ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
};

export default function OceanScope() {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState('explore');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [showFloatManager, setShowFloatManager] = useState(false);
  const [showLiveData, setShowLiveData] = useState(true);
  const [showInsightsDashboard, setShowInsightsDashboard] = useState(false);
  const { toast } = useToast();

  const handleRegionSelect = useCallback((region: string) => {
    setSelectedRegion(region);
    toast({
      title: 'Region selected',
      description: `Exploring ${region.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())} data.`,
    });
  }, [toast]);

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
    toast({
      title: 'Search initiated',
      description: `Finding results for "${query}".`,
    });
  }, [toast]);

  const handleRegionFilter = useCallback((region: string) => {
    setSelectedRegion(region);
    handleRegionSelect(region);
  }, [handleRegionSelect]);

  const handleCloseDataPanel = useCallback(() => {
    setSelectedRegion(null);
  }, []);

  const handleSectionChange = useCallback((section: string) => {
    setActiveSection(section);
    switch (section) {
      case 'data':
        setShowAnalytics(true);
        setShowLiveData(true);
        setShowFloatManager(true);
        setShowInsightsDashboard(true);
        break;
      case 'explore':
      case 'home':
        setShowAnalytics(false);
        setShowLiveData(true);
        setShowFloatManager(false);
        setShowInsightsDashboard(false);
        break;
      case 'about':
        toast({
          title: 'OceanScope',
          description: 'Ocean data visualization and analysis platform for SIH 2025.',
        });
        break;
      default:
        break;
    }
  }, [toast]);

  const handleToggleAnalytics = useCallback(() => {
    setShowAnalytics(prev => {
      const next = !prev;
      if (next) {
        setActiveSection('data');
        setShowInsightsDashboard(true);
      }
      return next;
    });
  }, []);

  return (
    <div className="fixed inset-0 bg-background">
      {/* Subtle noise texture overlay for depth */}
      <div className="noise-overlay" aria-hidden="true" />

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
          <OceanAnalytics isVisible={showAnalytics} />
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
          <ARGOFloatManager selectedRegion={selectedRegion} />
        )}
      </AnimatePresence>

      {/* AI Chat Assistant */}
      <FloatChatAI />

      {/* Ocean Insights Dashboard */}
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
    </div>
  );
}
