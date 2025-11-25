/**
 * Data Service Layer
 *
 * This service abstracts data access and provides a unified interface
 * for fetching metro and market data. It supports:
 *
 * 1. MVP: Static data from local files
 * 2. V2: Optional API integration with fallback to static data
 * 3. V3: Full API integration with caching
 *
 * Architecture Pattern: Repository Pattern
 * - Calling code doesn't know if data comes from static files or APIs
 * - Easy to swap implementations without changing consumers
 * - Built-in caching, error handling, and fallback logic
 */

import type {
  MetroArea,
  MarketAssumptions,
  MetroDataResponse,
  MarketDataResponse,
} from '../types/location';

import {
  METRO_AREAS_WITH_RATIOS,
  getMetroById as getStaticMetroById,
  searchMetros as searchStaticMetros,
} from '../data/metroAreas';

import { DEFAULT_MARKET_ASSUMPTIONS } from '../data/defaultAssumptions';

/**
 * Configuration for data service
 */
interface DataServiceConfig {
  // Feature flags for API integration
  useMetroAPI: boolean;
  useMarketDataAPI: boolean;

  // API endpoints (for future use)
  metroAPIEndpoint?: string;
  marketDataAPIEndpoint?: string;

  // Caching
  cacheDuration: number; // in milliseconds
  enableCaching: boolean;
}

/**
 * Default configuration (MVP: all static data)
 */
const DEFAULT_CONFIG: DataServiceConfig = {
  useMetroAPI: false, // MVP: use static data
  useMarketDataAPI: false, // MVP: use static data
  cacheDuration: 24 * 60 * 60 * 1000, // 24 hours
  enableCaching: true,
};

/**
 * Simple in-memory cache
 * (In V3, this could be replaced with localStorage or IndexedDB)
 */
class DataCache<T> {
  private cache: Map<string, { data: T; expiresAt: number }> = new Map();

  set(key: string, data: T, ttl: number): void {
    this.cache.set(key, {
      data,
      expiresAt: Date.now() + ttl,
    });
  }

  get(key: string): T | null {
    const cached = this.cache.get(key);

    if (!cached) {
      return null;
    }

    if (Date.now() > cached.expiresAt) {
      this.cache.delete(key);
      return null;
    }

    return cached.data;
  }

  clear(): void {
    this.cache.clear();
  }
}

/**
 * Data Service Class
 */
class DataService {
  private config: DataServiceConfig;
  private metroCache: DataCache<MetroArea>;
  private marketCache: DataCache<MarketAssumptions>;

  constructor(config: Partial<DataServiceConfig> = {}) {
    this.config = { ...DEFAULT_CONFIG, ...config };
    this.metroCache = new DataCache<MetroArea>();
    this.marketCache = new DataCache<MarketAssumptions>();
  }

  /**
   * Get all metro areas
   * MVP: Returns static data
   * Future: Could fetch from API
   */
  async getAllMetros(): Promise<MetroArea[]> {
    // For now, just return static data
    // In the future, this could check config.useMetroAPI and fetch from API
    return Promise.resolve(METRO_AREAS_WITH_RATIOS);
  }

  /**
   * Get metro area by ID
   * MVP: Returns static data
   * Future: API with fallback to static
   */
  async getMetro(id: string): Promise<MetroDataResponse> {
    // Check cache first
    if (this.config.enableCaching) {
      const cached = this.metroCache.get(id);
      if (cached) {
        return {
          success: true,
          data: cached,
          source: { provider: 'static', timestamp: new Date() },
        };
      }
    }

    // MVP: Use static data
    if (!this.config.useMetroAPI) {
      const data = getStaticMetroById(id);

      if (!data) {
        return {
          success: false,
          source: { provider: 'static', timestamp: new Date() },
          error: `Metro area with id "${id}" not found`,
        };
      }

      // Cache the result
      if (this.config.enableCaching) {
        this.metroCache.set(id, data, this.config.cacheDuration);
      }

      return {
        success: true,
        data,
        source: { provider: 'static', timestamp: new Date() },
      };
    }

    // Future: API integration would go here
    // Example:
    // try {
    //   const response = await fetch(`${this.config.metroAPIEndpoint}/${id}`);
    //   const apiData = await response.json();
    //   return {
    //     success: true,
    //     data: apiData,
    //     source: { provider: 'zillow', timestamp: new Date() },
    //   };
    // } catch (error) {
    //   // Fallback to static data
    //   const data = getStaticMetroById(id);
    //   return { success: !!data, data, ... };
    // }

    return {
      success: false,
      source: { provider: 'static', timestamp: new Date() },
      error: 'API integration not yet implemented',
    };
  }

  /**
   * Search metros by name or state
   */
  async searchMetros(query: string): Promise<MetroArea[]> {
    // For MVP, use static search
    return Promise.resolve(searchStaticMetros(query));
  }

  /**
   * Get current market assumptions
   * MVP: Returns static defaults
   * Future: API for current mortgage rates, etc.
   */
  async getMarketAssumptions(): Promise<MarketDataResponse> {
    const cacheKey = 'market-assumptions';

    // Check cache
    if (this.config.enableCaching) {
      const cached = this.marketCache.get(cacheKey);
      if (cached) {
        return {
          success: true,
          data: cached,
          source: { provider: 'static', timestamp: new Date() },
        };
      }
    }

    // MVP: Use static data
    if (!this.config.useMarketDataAPI) {
      const data = DEFAULT_MARKET_ASSUMPTIONS;

      if (this.config.enableCaching) {
        this.marketCache.set(cacheKey, data, this.config.cacheDuration);
      }

      return {
        success: true,
        data,
        source: { provider: 'static', timestamp: new Date() },
      };
    }

    // Future: Fetch current mortgage rates from Freddie Mac API
    // Example:
    // try {
    //   const mortgageRate = await fetchCurrentMortgageRate();
    //   return {
    //     success: true,
    //     data: { ...DEFAULT_MARKET_ASSUMPTIONS, mortgageRate },
    //     source: { provider: 'freddie-mac', timestamp: new Date() },
    //   };
    // } catch (error) {
    //   // Fallback to static
    // }

    return {
      success: false,
      source: { provider: 'static', timestamp: new Date() },
      error: 'API integration not yet implemented',
    };
  }

  /**
   * Update configuration
   * (Useful for feature flagging in production)
   */
  updateConfig(newConfig: Partial<DataServiceConfig>): void {
    this.config = { ...this.config, ...newConfig };
  }

  /**
   * Clear all caches
   * (Useful for forcing fresh data)
   */
  clearCache(): void {
    this.metroCache.clear();
    this.marketCache.clear();
  }
}

/**
 * Singleton instance
 * Export this for use throughout the app
 */
export const dataService = new DataService();

/**
 * Export types and class for testing/advanced usage
 */
export { DataService, DataServiceConfig };
export default dataService;

/**
 * Future API Integration Examples:
 *
 * 1. Enable API usage:
 *    dataService.updateConfig({ useMetroAPI: true, metroAPIEndpoint: 'https://api.example.com/metros' });
 *
 * 2. Fetch fresh data:
 *    dataService.clearCache();
 *    const metros = await dataService.getAllMetros();
 *
 * 3. Custom configuration for testing:
 *    const testService = new DataService({ enableCaching: false });
 */

/**
 * Example Future API Integrations:
 *
 * ZILLOW API:
 * - Endpoint: Zillow API (requires partnership)
 * - Data: ZHVI (home values), ZORI (rent), historical appreciation
 * - Update frequency: Monthly
 *
 * FREDDIE MAC API:
 * - Endpoint: http://www.freddiemac.com/pmms/
 * - Data: Primary Mortgage Market Survey (current rates)
 * - Update frequency: Weekly
 *
 * FRED API (Federal Reserve):
 * - Endpoint: https://fred.stlouisfed.org/docs/api/
 * - Data: Economic indicators, inflation, house price indices
 * - Update frequency: Various
 *
 * Implementation would look like:
 *
 * async function fetchCurrentMortgageRate(): Promise<number> {
 *   const response = await fetch('https://api.freddiemac.com/v1/rates/current');
 *   const data = await response.json();
 *   return data.rate / 100; // Convert to decimal
 * }
 *
 * async function fetchZillowHomeValue(metroId: string): Promise<number> {
 *   const response = await fetch(`https://api.zillow.com/v1/zhvi/${metroId}`);
 *   const data = await response.json();
 *   return data.medianValue;
 * }
 */
