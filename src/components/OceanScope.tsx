import React, { useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useToast } from '@/hooks/use-toast';
import EarthCanvas from './EarthCanvas';
import FloatingSearch from './FloatingSearch';
import DataPanel from './DataPanel';
import ARGOFloatManager from './ARGOFloatManager';
import FloatChatAI from './FloatChatAI';
import LiveDataStream from './LiveDataStream';
import OceanAnalytics from './OceanAnalytics';
import StatusHeader from './StatusHeader';
import OceanInsightsDashboard from './OceanInsightsDashboard';
import PanelDock from './PanelDock';

export default function OceanScope() {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState('explore');
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [showFloatManager, setShowFloatManager] = useState(false);
  const [showLiveData, setShowLiveData] = useState(false);
  const [showInsightsDashboard, setShowInsightsDashboard] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const { toast } = useToast();

  const handleRegionSelect = useCallback((region: string) => {
    setSelectedRegion(region);
  }, []);

  const handleSearch = useCallback((query: string) => {
    // Search handled inline — no toast spam
    void query;
  }, []);

  const handleRegionFilter = useCallback((region: string) => {
    setSelectedRegion(region);
  }, []);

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
        setShowLiveData(false);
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

  return (
    <div className="fixed inset-0 bg-background">
      <div className="noise-overlay" aria-hidden="true" />

      <StatusHeader
        activeSection={activeSection}
        onSectionChange={handleSectionChange}
      />

      <EarthCanvas
        onRegionSelect={handleRegionSelect}
        selectedRegion={selectedRegion}
        className="absolute inset-0 pt-14"
      />

      <FloatingSearch
        onSearch={handleSearch}
        onRegionFilter={handleRegionFilter}
      />

      <PanelDock
        showLiveData={showLiveData}
        showFloatManager={showFloatManager}
        showAnalytics={showAnalytics}
        onToggleLiveData={() => setShowLiveData((v) => !v)}
        onToggleFloatManager={() => setShowFloatManager((v) => !v)}
        onToggleAnalytics={() => {
          setShowAnalytics((v) => {
            const next = !v;
            if (next) setShowInsightsDashboard(true);
            return next;
          });
        }}
        onToggleChat={() => setIsChatOpen((v) => !v)}
        isChatOpen={isChatOpen}
      />

      <AnimatePresence>
        {showAnalytics && <OceanAnalytics isVisible={showAnalytics} />}
      </AnimatePresence>

      <AnimatePresence>
        {showLiveData && <LiveDataStream offsetForPanel={!!selectedRegion} />}
      </AnimatePresence>

      <AnimatePresence>
        {showFloatManager && <ARGOFloatManager selectedRegion={selectedRegion} />}
      </AnimatePresence>

      <FloatChatAI isOpen={isChatOpen} onOpenChange={setIsChatOpen} />

      <OceanInsightsDashboard
        isVisible={showInsightsDashboard}
        onClose={() => setShowInsightsDashboard(false)}
        selectedRegion={selectedRegion}
      />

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
