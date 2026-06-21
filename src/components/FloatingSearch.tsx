import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronDown } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

interface FloatingSearchProps {
  onSearch: (query: string) => void;
  onRegionFilter: (region: string) => void;
  className?: string;
}

const regions = [
  { id: 'arabian-sea', name: 'Arabian Sea' },
  { id: 'indian-ocean', name: 'Indian Ocean' },
  { id: 'pacific-ocean', name: 'Pacific Ocean' },
  { id: 'atlantic-ocean', name: 'Atlantic Ocean' },
];

const suggestions = [
  'ARGO float profiles',
  'Sea surface temperature',
  'Salinity measurements',
  'Ocean current velocity',
];

export default function FloatingSearch({ onSearch, onRegionFilter, className }: FloatingSearchProps) {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [showRegions, setShowRegions] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
      setIsFocused(false);
      inputRef.current?.blur();
    }
  };

  const showDropdown = isFocused && (query.length > 0 || showRegions);

  return (
    <motion.div
      className={cn('fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-30 w-full max-w-md px-4', className)}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="command-bar">
        <form onSubmit={handleSubmit} className="relative">
          <div className="flex items-center gap-2 px-3 py-2">
            <Search className="h-4 w-4 shrink-0 text-muted-foreground" strokeWidth={1.75} />
            <Input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setTimeout(() => setIsFocused(false), 150)}
              placeholder="Search regions, floats, parameters…"
              className="h-9 flex-1 border-0 bg-transparent px-0 text-sm shadow-none placeholder:text-muted-foreground/70 focus-visible:ring-0 focus-visible:ring-offset-0"
            />
            <button
              type="button"
              onClick={() => setShowRegions(!showRegions)}
              className={cn(
                'flex items-center gap-1 rounded-md px-2 py-1 text-xs text-muted-foreground transition-colors hover:text-foreground',
                showRegions && 'text-foreground bg-muted/50'
              )}
            >
              Regions
              <ChevronDown className={cn('h-3 w-3 transition-transform', showRegions && 'rotate-180')} />
            </button>
            <kbd className="hidden sm:inline-flex h-5 items-center rounded border border-border/60 bg-muted/30 px-1.5 font-mono-data text-[10px] text-muted-foreground">
              ⌘K
            </kbd>
          </div>

          <AnimatePresence>
            {showDropdown && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.18 }}
                className="overflow-hidden border-t border-border/40"
              >
                {showRegions ? (
                  <div className="grid grid-cols-2 gap-px bg-border/30 p-px">
                    {regions.map((region) => (
                      <button
                        key={region.id}
                        type="button"
                        onMouseDown={() => {
                          onRegionFilter(region.id);
                          setShowRegions(false);
                          setIsFocused(false);
                        }}
                        className="bg-card px-3 py-2.5 text-left text-sm transition-colors hover:bg-muted/40"
                      >
                        <span className="font-medium">{region.name}</span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="py-1">
                    {suggestions
                      .filter((s) => s.toLowerCase().includes(query.toLowerCase()))
                      .map((suggestion) => (
                        <button
                          key={suggestion}
                          type="button"
                          onMouseDown={() => {
                            setQuery(suggestion);
                            onSearch(suggestion);
                            setIsFocused(false);
                          }}
                          className="flex w-full items-center gap-3 px-4 py-2 text-left text-sm text-muted-foreground transition-colors hover:bg-muted/30 hover:text-foreground"
                        >
                          <Search className="h-3.5 w-3.5 shrink-0 opacity-50" />
                          {suggestion}
                        </button>
                      ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </div>
    </motion.div>
  );
}
