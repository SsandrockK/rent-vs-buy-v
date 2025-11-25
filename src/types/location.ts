/**
 * Location and Metro Area Type Definitions
 *
 * Architecture: Designed to support both static and API-based data sources.
 * Future-proofing: All data includes metadata for source tracking and freshness.
 */

export interface MetroArea {
  id: string;
  name: string;
  state: string;

  // Housing Market Data
  medianHomePrice: number;
  medianRent: number; // 3-bedroom equivalent

  // Tax & Insurance Rates (as decimals, e.g., 0.0074 = 0.74%)
  propertyTaxRate: number;
  homeInsuranceRate: number; // Annual insurance as % of home value

  // Historical Performance
  appreciation10Year: number; // 10-year CAGR

  // Calculated Fields
  rentToPriceRatio?: number; // Calculated: (annual rent / price) * 100

  // Metadata (for future API integration)
  dataSource?: DataSource;
  lastUpdated?: Date;
}

export interface DataSource {
  provider: 'static' | 'zillow' | 'redfin' | 'freddie-mac' | 'fred' | 'custom';
  timestamp: Date;
  version?: string;
}

export interface MarketAssumptions {
  // Current Market Rates
  mortgageRate: number; // Current 30-year fixed rate
  investmentReturn: number; // Expected real return (after inflation)
  inflationRate: number;
  rentIncreaseRate: number;

  // Standard Costs
  maintenanceRate: number; // As % of home value annually
  closingCostRate: number; // As % of purchase price
  sellingCostRate: number; // As % of sale price (realtor fees, etc.)
  renterInsuranceAnnual: number; // Fixed annual cost

  // Metadata
  dataSource?: DataSource;
  lastUpdated?: Date;
}

/**
 * Future API Response Interface
 *
 * This structure allows us to:
 * 1. Fetch data from APIs
 * 2. Cache responses
 * 3. Fall back to static data if API fails
 * 4. Track data freshness
 */
export interface MetroDataResponse {
  success: boolean;
  data?: MetroArea;
  source: DataSource;
  error?: string;
  cachedUntil?: Date;
}

export interface MarketDataResponse {
  success: boolean;
  data?: MarketAssumptions;
  source: DataSource;
  error?: string;
  cachedUntil?: Date;
}
