import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface FloatingSearchProps {
  onSearch: (query: string) => void;
  onRegionFilter: (region: string) => void;
  className?: string;
}

const regions = [
  { id: 'arabian-sea', name: 'Arabian Sea', color: 'bg-blue-500' },
  { id: 'indian-ocean', name: 'Indian Ocean', color: 'bg-cyan-500' },
  { id: 'pacific-ocean', name: 'Pacific Ocean', color: 'bg-indigo-500' },
  { id: 'atlantic-ocean', name: 'Atlantic Ocean', color: 'bg-rose-500' },
];

export default function FloatingSearch({ onSearch, onRegionFilter, className }: FloatingSearchProps) {
  const [query, setQuery] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
      setIsExpanded(false);
    }
  };

  const handleFocus = () => setIsExpanded(true);
  const handleBlur = () => {
    if (!query && !showFilters) {
      setIsExpanded(false);
    }
  };

  return (
    <motion.div
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-30 ${className}`}
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.8, duration: 0.5, ease: 'easeOut' }}
    >
      <div className="border border-border/50 bg-card/95 backdrop-blur-md rounded-lg p-3 min-w-[320px]">
        <form onSubmit={handleSubmit} className="relative">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={handleFocus}
                onBlur={handleBlur}
                placeholder="Explore ocean data..."
                className="pl-9 pr-3 h-10 bg-transparent border-none text-foreground placeholder:text-muted-foreground focus-visible:ring-0 focus-visible:ring-offset-0 text-base"
              />
            </div>

            <Button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              variant={showFilters ? 'default' : 'ghost'}
              size="sm"
              className="h-10 w-10 p-0 rounded-md"
            >
              <Filter className="w-4 h-4" />
            </Button>
          </div>

          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="mt-3 overflow-hidden"
              >
                <div className="grid grid-cols-2 gap-2">
                  {regions.map((region) => (
                    <button
                      key={region.id}
                      onClick={() => onRegionFilter(region.id)}
                      className="flex items-center gap-2 p-2.5 rounded-md bg-muted/40 hover:bg-muted/70 transition-colors text-left"
                    >
                      <div className={`w-2.5 h-2.5 rounded-full ${region.color}`} />
                      <span className="text-sm font-medium">{region.name}</span>
                      <Globe className="w-3.5 h-3.5 ml-auto text-muted-foreground" />
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {isExpanded && query && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="absolute top-full left-0 right-0 mt-2 bg-card border border-border/50 rounded-lg overflow-hidden z-50"
              >
                {['ARGO Float Data', 'Temperature Profiles', 'Salinity Measurements', 'Ocean Currents'].map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => {
                      setQuery(suggestion);
                      onSearch(suggestion);
                      setIsExpanded(false);
                    }}
                    className="w-full px-4 py-2.5 text-left hover:bg-muted/50 transition-colors border-b border-border/20 last:border-b-0 text-sm"
                  >
                    <div className="flex items-center gap-3">
                      <Search className="w-3.5 h-3.5 text-muted-foreground" />
                      <span>{suggestion}</span>
                    </div>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </div>
    </motion.div>
  );
}
