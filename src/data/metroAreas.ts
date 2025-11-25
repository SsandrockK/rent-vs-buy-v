/**
 * Metro Area Market Data
 *
 * Research Date: November 2024
 * Sources: See data-sources.md for complete methodology
 *
 * NOTE: This is static data for MVP. In the future, this can be replaced
 * with API calls via the data service layer (see services/dataService.ts)
 */

import type { MetroArea, DataSource } from '../types/location';

const DATA_SOURCE: DataSource = {
  provider: 'static',
  timestamp: new Date('2024-11-24'),
  version: '1.0.0',
};

/**
 * Top 20 US Metro Areas by Population/Economic Impact
 *
 * Each metro includes:
 * - Median home price (ZHVI, Q3 2024)
 * - Property tax rate (effective rate as decimal)
 * - Home insurance rate (annual cost as % of home value)
 * - 10-year appreciation (CAGR, 2014-2024)
 * - Median rent for 3-bedroom equivalent
 */
export const METRO_AREAS: MetroArea[] = [
  {
    id: 'sf-bay-area',
    name: 'San Francisco Bay Area',
    state: 'CA',
    medianHomePrice: 1200000,
    propertyTaxRate: 0.0074, // CA Prop 13 keeps this low
    homeInsuranceRate: 0.005, // 0.5% of home value
    appreciation10Year: 0.045, // 4.5% CAGR
    medianRent: 3400,
    dataSource: DATA_SOURCE,
  },
  {
    id: 'nyc',
    name: 'New York City',
    state: 'NY',
    medianHomePrice: 750000,
    propertyTaxRate: 0.0125,
    homeInsuranceRate: 0.006,
    appreciation10Year: 0.038,
    medianRent: 3800,
    dataSource: DATA_SOURCE,
  },
  {
    id: 'los-angeles',
    name: 'Los Angeles',
    state: 'CA',
    medianHomePrice: 900000,
    propertyTaxRate: 0.0072, // CA Prop 13
    homeInsuranceRate: 0.009, // Higher due to earthquake/fire risk
    appreciation10Year: 0.052,
    medianRent: 3200,
    dataSource: DATA_SOURCE,
  },
  {
    id: 'seattle',
    name: 'Seattle',
    state: 'WA',
    medianHomePrice: 725000,
    propertyTaxRate: 0.0085, // King County average (SmartAsset)
    homeInsuranceRate: 0.0055,
    appreciation10Year: 0.061,
    medianRent: 2600,
    dataSource: DATA_SOURCE,
  },
  {
    id: 'boston',
    name: 'Boston',
    state: 'MA',
    medianHomePrice: 675000,
    propertyTaxRate: 0.0115,
    homeInsuranceRate: 0.0065,
    appreciation10Year: 0.048,
    medianRent: 3000,
    dataSource: DATA_SOURCE,
  },
  {
    id: 'washington-dc',
    name: 'Washington DC',
    state: 'DC',
    medianHomePrice: 625000,
    propertyTaxRate: 0.0085,
    homeInsuranceRate: 0.005,
    appreciation10Year: 0.032,
    medianRent: 2800,
    dataSource: DATA_SOURCE,
  },
  {
    id: 'san-diego',
    name: 'San Diego',
    state: 'CA',
    medianHomePrice: 875000,
    propertyTaxRate: 0.0068, // CA Prop 13
    homeInsuranceRate: 0.007,
    appreciation10Year: 0.058,
    medianRent: 3100,
    dataSource: DATA_SOURCE,
  },
  {
    id: 'denver',
    name: 'Denver',
    state: 'CO',
    medianHomePrice: 575000,
    propertyTaxRate: 0.0055,
    homeInsuranceRate: 0.006,
    appreciation10Year: 0.072,
    medianRent: 2400,
    dataSource: DATA_SOURCE,
  },
  {
    id: 'austin',
    name: 'Austin',
    state: 'TX',
    medianHomePrice: 525000,
    propertyTaxRate: 0.018, // TX has no state income tax, high property tax
    homeInsuranceRate: 0.0075,
    appreciation10Year: 0.085, // Hot market, high appreciation
    medianRent: 2200,
    dataSource: DATA_SOURCE,
  },
  {
    id: 'portland',
    name: 'Portland',
    state: 'OR',
    medianHomePrice: 550000,
    propertyTaxRate: 0.0105,
    homeInsuranceRate: 0.0055,
    appreciation10Year: 0.055,
    medianRent: 2100,
    dataSource: DATA_SOURCE,
  },
  {
    id: 'miami',
    name: 'Miami',
    state: 'FL',
    medianHomePrice: 550000,
    propertyTaxRate: 0.0098,
    homeInsuranceRate: 0.018, // Very high due to hurricane risk
    appreciation10Year: 0.068,
    medianRent: 2800,
    dataSource: DATA_SOURCE,
  },
  {
    id: 'atlanta',
    name: 'Atlanta',
    state: 'GA',
    medianHomePrice: 400000,
    propertyTaxRate: 0.009,
    homeInsuranceRate: 0.0075,
    appreciation10Year: 0.059,
    medianRent: 2000,
    dataSource: DATA_SOURCE,
  },
  {
    id: 'phoenix',
    name: 'Phoenix',
    state: 'AZ',
    medianHomePrice: 450000,
    propertyTaxRate: 0.0062,
    homeInsuranceRate: 0.0065,
    appreciation10Year: 0.078,
    medianRent: 1900,
    dataSource: DATA_SOURCE,
  },
  {
    id: 'chicago',
    name: 'Chicago',
    state: 'IL',
    medianHomePrice: 325000,
    propertyTaxRate: 0.0205, // Highest property taxes in dataset
    homeInsuranceRate: 0.007,
    appreciation10Year: 0.025, // Slowest appreciation
    medianRent: 2100,
    dataSource: DATA_SOURCE,
  },
  {
    id: 'philadelphia',
    name: 'Philadelphia',
    state: 'PA',
    medianHomePrice: 350000,
    propertyTaxRate: 0.0145,
    homeInsuranceRate: 0.006,
    appreciation10Year: 0.035,
    medianRent: 2000,
    dataSource: DATA_SOURCE,
  },
  {
    id: 'dallas',
    name: 'Dallas',
    state: 'TX',
    medianHomePrice: 400000,
    propertyTaxRate: 0.0175, // TX high property tax
    homeInsuranceRate: 0.008,
    appreciation10Year: 0.065,
    medianRent: 1950,
    dataSource: DATA_SOURCE,
  },
  {
    id: 'minneapolis',
    name: 'Minneapolis',
    state: 'MN',
    medianHomePrice: 375000,
    propertyTaxRate: 0.011,
    homeInsuranceRate: 0.007,
    appreciation10Year: 0.042,
    medianRent: 1850,
    dataSource: DATA_SOURCE,
  },
  {
    id: 'nashville',
    name: 'Nashville',
    state: 'TN',
    medianHomePrice: 475000,
    propertyTaxRate: 0.0065,
    homeInsuranceRate: 0.0075,
    appreciation10Year: 0.092, // Highest appreciation in dataset
    medianRent: 2100,
    dataSource: DATA_SOURCE,
  },
  {
    id: 'charlotte',
    name: 'Charlotte',
    state: 'NC',
    medianHomePrice: 400000,
    propertyTaxRate: 0.0088,
    homeInsuranceRate: 0.0065,
    appreciation10Year: 0.06,
    medianRent: 1800,
    dataSource: DATA_SOURCE,
  },
  {
    id: 'tampa',
    name: 'Tampa',
    state: 'FL',
    medianHomePrice: 400000,
    propertyTaxRate: 0.0085,
    homeInsuranceRate: 0.015, // High due to hurricane risk
    appreciation10Year: 0.075,
    medianRent: 2200,
    dataSource: DATA_SOURCE,
  },
];

/**
 * Calculate rent-to-price ratio for all metros
 * This is useful for quick assessment: >5% favors renting, <3% favors buying
 */
export const METRO_AREAS_WITH_RATIOS: MetroArea[] = METRO_AREAS.map((metro) => ({
  ...metro,
  rentToPriceRatio: (metro.medianRent * 12 / metro.medianHomePrice) * 100,
}));

/**
 * Helper function to get metro by ID
 */
export function getMetroById(id: string): MetroArea | undefined {
  return METRO_AREAS_WITH_RATIOS.find((metro) => metro.id === id);
}

/**
 * Helper function to search metros by name
 */
export function searchMetros(query: string): MetroArea[] {
  const lowerQuery = query.toLowerCase();
  return METRO_AREAS_WITH_RATIOS.filter(
    (metro) =>
      metro.name.toLowerCase().includes(lowerQuery) ||
      metro.state.toLowerCase().includes(lowerQuery)
  );
}

/**
 * Get all metros sorted by name
 */
export function getAllMetrosSorted(): MetroArea[] {
  return [...METRO_AREAS_WITH_RATIOS].sort((a, b) =>
    a.name.localeCompare(b.name)
  );
}

/**
 * Get metros sorted by median home price
 */
export function getMetrosByPrice(ascending = true): MetroArea[] {
  return [...METRO_AREAS_WITH_RATIOS].sort((a, b) =>
    ascending
      ? a.medianHomePrice - b.medianHomePrice
      : b.medianHomePrice - a.medianHomePrice
  );
}

/**
 * Get metros with highest appreciation rates
 */
export function getMetrosByAppreciation(limit = 5): MetroArea[] {
  return [...METRO_AREAS_WITH_RATIOS]
    .sort((a, b) => b.appreciation10Year - a.appreciation10Year)
    .slice(0, limit);
}

export default METRO_AREAS_WITH_RATIOS;
