import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Mic, Filter, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface FloatingSearchProps {
  onSearch: (query: string) => void;
  onRegionFilter: (region: string) => void;
  className?: string;
}

export default function FloatingSearch({ onSearch, onRegionFilter, className }: FloatingSearchProps) {
  const [query, setQuery] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const regions = [
    { id: 'arabian-sea', name: 'Arabian Sea', color: 'hsl(210 100% 50%)' },
    { id: 'indian-ocean', name: 'Indian Ocean', color: 'hsl(180 100% 50%)' },
    { id: 'pacific-ocean', name: 'Pacific Ocean', color: 'hsl(240 100% 60%)' },
    { id: 'atlantic-ocean', name: 'Atlantic Ocean', color: 'hsl(10 85% 65%)' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
      setIsExpanded(false);
    }
  };

  const handleVoiceSearch = () => {
    setIsListening(!isListening);
    // Voice recognition would be implemented here
    setTimeout(() => setIsListening(false), 2000);
  };

  const handleFocus = () => {
    setIsExpanded(true);
  };

  const handleBlur = () => {
    if (!query && !showFilters) {
      setIsExpanded(false);
    }
  };

  return (
    <motion.div 
      className={`fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50 ${className}`}
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1, duration: 0.8, ease: "easeOut" }}
    >
      <motion.div
        className="search-crystal min-w-[320px]"
        animate={{ 
          width: isExpanded ? 480 : 320,
          height: isExpanded ? 'auto' : 64 
        }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      >
        <form onSubmit={handleSubmit} className="relative">
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-primary w-5 h-5" />
              <Input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={handleFocus}
                onBlur={handleBlur}
                placeholder="Explore ocean data..."
                className="pl-12 pr-12 h-12 bg-transparent border-none text-foreground placeholder:text-muted-foreground focus:ring-0 text-lg"
              />
              <Button
                type="button"
                onClick={handleVoiceSearch}
                className={`absolute right-2 top-1/2 transform -translate-y-1/2 w-8 h-8 p-0 rounded-full transition-all duration-300 ${
                  isListening 
                    ? 'bg-accent text-accent-foreground animate-pulse-glow' 
                    : 'bg-transparent hover:bg-primary/20'
                }`}
              >
                <Mic className={`w-4 h-4 ${isListening ? 'animate-pulse' : ''}`} />
              </Button>
            </div>
            
            <Button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className={`w-12 h-12 p-0 rounded-full transition-all duration-300 ${
                showFilters 
                  ? 'bg-primary text-primary-foreground' 
                  : 'bg-transparent hover:bg-primary/20'
              }`}
            >
              <Filter className="w-5 h-5" />
            </Button>
          </div>

          {/* Voice Visualization */}
          <AnimatePresence>
            {isListening && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="absolute -top-16 left-1/2 transform -translate-x-1/2"
              >
                <div className="flex items-center gap-1 bg-card/80 backdrop-blur-lg rounded-full px-4 py-2">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="w-1 bg-accent rounded-full"
                      animate={{
                        height: [4, 16, 4],
                      }}
                      transition={{
                        duration: 0.5,
                        repeat: Infinity,
                        delay: i * 0.1,
                      }}
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Expanded Filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-4 overflow-hidden"
              >
                <div className="grid grid-cols-2 gap-2">
                  {regions.map((region) => (
                    <motion.button
                      key={region.id}
                      onClick={() => onRegionFilter(region.id)}
                      className="flex items-center gap-2 p-3 rounded-lg bg-card/30 hover:bg-card/50 transition-all duration-200 hover:scale-105"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: region.color }}
                      />
                      <span className="text-sm font-medium">{region.name}</span>
                      <Globe className="w-4 h-4 ml-auto opacity-60" />
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Search Suggestions */}
          <AnimatePresence>
            {isExpanded && query && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute top-full left-0 right-0 mt-2 bg-card/80 backdrop-blur-xl rounded-xl border border-border/50 overflow-hidden"
              >
                {['ARGO Float Data', 'Temperature Profiles', 'Salinity Measurements', 'Ocean Currents'].map((suggestion, index) => (
                  <motion.button
                    key={suggestion}
                    onClick={() => {
                      setQuery(suggestion);
                      onSearch(suggestion);
                      setIsExpanded(false);
                    }}
                    className="w-full px-4 py-3 text-left hover:bg-primary/10 transition-colors duration-200 border-b border-border/30 last:border-b-0"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="flex items-center gap-3">
                      <Search className="w-4 h-4 text-muted-foreground" />
                      <span>{suggestion}</span>
                    </div>
                  </motion.button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </motion.div>
    </motion.div>
  );
}