import { useState, useRef, useEffect } from 'react';
import { Search, X, Loader2, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Soft Tech search bar — pill-shaped, warm-tinted focus glow, neumorphic dropdown.
 */
export default function SearchBar({ onSearch, onSelect, query, results, searching }) {
  const [focused, setFocused] = useState(false);
  const inputRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setFocused(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const showDropdown = focused && (results.length > 0 || searching || (query && query.length >= 2));

  return (
    <div ref={containerRef} className="relative w-full max-w-md" id="search-container">
      <div className="relative">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
        <input
          ref={inputRef}
          id="city-search-input"
          type="text"
          value={query}
          onChange={(e) => onSearch(e.target.value)}
          onFocus={() => setFocused(true)}
          placeholder="Search any city..."
          className="soft-input w-full py-3.5 pl-12 pr-10 text-sm font-quicksand tracking-wide font-medium"
          autoComplete="off"
        />
        {query && (
          <motion.button
            whileHover={{ scale: 1.2, rotate: 90 }}
            whileTap={{ scale: 0.8 }}
            onClick={() => {
              onSearch('');
              inputRef.current?.focus();
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full hover:bg-primary-glow transition-colors"
            aria-label="Clear search"
          >
            <X size={15} className="text-text-muted" />
          </motion.button>
        )}
      </div>

      <AnimatePresence>
        {showDropdown && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="soft-dropdown absolute z-50 mt-2.5 w-full overflow-hidden"
          >
            {searching ? (
              <div className="flex items-center justify-center gap-2.5 py-7 text-text-muted">
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>
                  <Loader2 size={18} className="text-primary" />
                </motion.div>
                <span className="text-sm font-quicksand font-medium">Searching...</span>
              </div>
            ) : results.length > 0 ? (
              <div className="py-2 px-2 max-h-72 overflow-y-auto">
                {results.map((city, index) => (
                  <motion.button
                    key={`${city.id}-${index}`}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.03 }}
                    onClick={() => {
                      onSelect(city);
                      setFocused(false);
                      onSearch('');
                    }}
                    className="soft-dropdown-item flex items-center gap-3 w-full text-left"
                    id={`search-result-${index}`}
                  >
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                      style={{ background: 'rgba(255,140,66,0.08)' }}>
                      <MapPin size={14} className="text-primary" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-text-primary truncate font-quicksand">
                        {city.name}
                      </p>
                      <p className="text-xs text-text-muted truncate font-quicksand">
                        {[city.admin1, city.country].filter(Boolean).join(', ')}
                      </p>
                    </div>
                    {city.country_code && (
                      <span className="text-[10px] text-text-muted font-quicksand shrink-0 px-2 py-0.5 rounded-full font-bold"
                        style={{ background: 'rgba(0,0,0,0.03)' }}>
                        {city.country_code}
                      </span>
                    )}
                  </motion.button>
                ))}
              </div>
            ) : query && query.length >= 2 ? (
              <div className="py-7 text-center text-text-muted text-sm font-quicksand font-medium">
                No cities found for "{query}"
              </div>
            ) : null}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
