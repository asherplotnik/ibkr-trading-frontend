// Color cache utility for persistent symbol color assignments
const COLOR_CACHE_KEY = 'portfolio_chart_colors';

interface ColorCache {
  [symbol: string]: string;
}

// Light spectrum colors that work well on dark backgrounds
const LIGHT_SPECTRUM_COLORS = [
  '#22d3ee', // cyan
  '#ef4444', // red
  '#f59e0b', // amber
  '#8b5cf6', // purple
  '#10b981', // emerald
  '#06b6d4', // sky blue
  '#84cc16', // lime
  '#f97316', // orange
  '#ec4899', // pink
  '#6366f1', // indigo
  '#14b8a6', // teal
  '#f59e0b', // yellow
  '#ef4444', // rose
  '#8b5cf6', // violet
  '#06b6d4', // cyan
  '#84cc16', // green
  '#f97316', // amber
  '#ec4899', // fuchsia
  '#6366f1', // blue
  '#14b8a6', // emerald
  '#a855f7', // violet
  '#06b6d4', // sky
  '#84cc16', // lime
  '#f97316', // orange
  '#ec4899', // pink
  '#6366f1', // indigo
  '#14b8a6', // teal
  '#f59e0b', // yellow
  '#ef4444', // rose
  '#8b5cf6', // violet
];

// Predefined colors for common symbols (can be overridden by cache)
const PREDEFINED_COLORS: ColorCache = {
  NVDA: '#22d3ee',  // cyan
  TSLA: '#ef4444',  // red
  MSFT: '#f59e0b',  // amber/orange
  PLTR: '#8b5cf6',  // purple
  QQQ: '#10b981',   // emerald
};

/**
 * Load color cache from localStorage
 */
export const loadColorCache = (): ColorCache => {
  try {
    const cached = localStorage.getItem(COLOR_CACHE_KEY);
    if (cached) {
      return JSON.parse(cached);
    }
  } catch (error) {
    console.warn('Failed to load color cache from localStorage:', error);
  }
  return {};
};

/**
 * Save color cache to localStorage
 */
export const saveColorCache = (cache: ColorCache): void => {
  try {
    localStorage.setItem(COLOR_CACHE_KEY, JSON.stringify(cache));
  } catch (error) {
    console.warn('Failed to save color cache to localStorage:', error);
  }
};

/**
 * Get color for a symbol, using cache first, then predefined, then generating new
 */
export const getColorForSymbol = (symbol: string, cache: ColorCache): string => {
  // Check cache first
  if (cache[symbol]) {
    return cache[symbol];
  }

  // Check predefined colors
  if (PREDEFINED_COLORS[symbol]) {
    return PREDEFINED_COLORS[symbol];
  }

  // Generate new color based on symbol hash for consistency
  const hash = symbol.split('').reduce((a, b) => {
    a = ((a << 5) - a) + b.charCodeAt(0);
    return a & a;
  }, 0);
  
  const colorIndex = Math.abs(hash) % LIGHT_SPECTRUM_COLORS.length;
  return LIGHT_SPECTRUM_COLORS[colorIndex];
};

/**
 * Generate a complete color palette for symbols with caching
 */
export const generateColorPalette = (symbols: string[]): { [key: string]: string } => {
  const cache = loadColorCache();
  const palette: { [key: string]: string } = {
    TOTAL: '#ffffff' // Always white for total line
  };

  let cacheUpdated = false;

  console.log('Generating palette for symbols:', symbols);
  console.log('Current cache:', cache);

  symbols.forEach(symbol => {
    let color;
    
    // If symbol is in cache, use cached color
    if (cache[symbol]) {
      color = cache[symbol];
      console.log(`Using cached color for ${symbol}: ${color}`);
    } else {
      // Generate new color with some randomness
      const symbolHash = symbol.split('').reduce((a, b) => {
        a = ((a << 5) - a) + b.charCodeAt(0);
        return a & a;
      }, 0);
      
      // Add time-based randomness to get different colors when cache is cleared
      const timeSeed = Date.now() % 1000;
      const combinedHash = Math.abs(symbolHash + timeSeed);
      
      const colorIndex = combinedHash % LIGHT_SPECTRUM_COLORS.length;
      color = LIGHT_SPECTRUM_COLORS[colorIndex];
      
      // Add to cache
      cache[symbol] = color;
      cacheUpdated = true;
      console.log(`Generated new color for ${symbol}: ${color} (hash: ${combinedHash})`);
    }
    
    palette[symbol] = color;
  });

  // Save updated cache if we added new colors
  if (cacheUpdated) {
    saveColorCache(cache);
    console.log('Cache updated and saved');
  }

  console.log('Final palette:', palette);
  return palette;
};

/**
 * Clear the color cache (useful for testing or resetting colors)
 */
export const clearColorCache = (): void => {
  try {
    localStorage.removeItem(COLOR_CACHE_KEY);
    console.log('Color cache cleared from localStorage');
  } catch (error) {
    console.warn('Failed to clear color cache:', error);
  }
};

/**
 * Get all cached colors (useful for debugging)
 */
export const getAllCachedColors = (): ColorCache => {
  return loadColorCache();
};
