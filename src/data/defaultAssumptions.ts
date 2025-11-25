/**
 * Default Market Assumptions
 *
 * Research Date: November 2024
 * Sources: Freddie Mac, Federal Reserve, historical market data
 *
 * These assumptions can be:
 * 1. Used as-is for MVP (static data)
 * 2. Overridden by API data in future versions
 * 3. Adjusted by users in the UI
 */

import type { MarketAssumptions, DataSource } from '../types/location';

const DATA_SOURCE: DataSource = {
  provider: 'static',
  timestamp: new Date('2024-11-24'),
  version: '1.0.0',
};

/**
 * Default market assumptions for calculations
 *
 * These represent typical/average values as of November 2024
 * Users can adjust these in the UI to match their specific situation
 */
export const DEFAULT_MARKET_ASSUMPTIONS: MarketAssumptions = {
  // Current Market Rates (as of Nov 2024)
  mortgageRate: 0.07, // 7.0% - Freddie Mac 30-year fixed average
  investmentReturn: 0.07, // 7% real return (S&P 500 historical, inflation-adjusted)
  inflationRate: 0.025, // 2.5% - Near Fed target
  rentIncreaseRate: 0.035, // 3.5% annually - Historical average

  // Standard Homeownership Costs
  maintenanceRate: 0.01, // 1% of home value annually - Industry standard
  closingCostRate: 0.025, // 2.5% of purchase price - Typical closing costs
  sellingCostRate: 0.07, // 7% of sale price - Realtor fees (5-6%) + other costs
  renterInsuranceAnnual: 240, // $240/year (~$20/month) - National average

  // Metadata
  dataSource: DATA_SOURCE,
  lastUpdated: new Date('2024-11-24'),
};

/**
 * Mortgage rate ranges for validation and UI bounds
 */
export const MORTGAGE_RATE_BOUNDS = {
  min: 0.025, // 2.5% - Historical low (2020-2021)
  max: 0.10, // 10% - Historical context
  typical: 0.07, // 7% - Current typical rate
};

/**
 * Investment return ranges
 */
export const INVESTMENT_RETURN_BOUNDS = {
  min: 0.03, // 3% - Conservative (bonds/cash)
  max: 0.10, // 10% - Optimistic (stock market nominal)
  typical: 0.07, // 7% - Historical real return (after inflation)
};

/**
 * Home appreciation ranges
 */
export const APPRECIATION_BOUNDS = {
  min: -0.02, // -2% - Pessimistic (declining market)
  max: 0.10, // 10% - Very optimistic (hot market)
  typical: 0.04, // 4% - Long-term national average
};

/**
 * Years in home bounds
 */
export const YEARS_IN_HOME_BOUNDS = {
  min: 1,
  max: 30,
  typical: 7, // National average before moving
  breakEvenTypical: 5, // Typical break-even point
};

/**
 * 2024 Federal Tax Brackets (Single Filer)
 * Source: IRS
 */
export const TAX_BRACKETS_SINGLE_2024 = [
  { rate: 0.10, min: 0, max: 11600 },
  { rate: 0.12, min: 11601, max: 47150 },
  { rate: 0.22, min: 47151, max: 100525 },
  { rate: 0.24, min: 100526, max: 191950 },
  { rate: 0.32, min: 191951, max: 243725 },
  { rate: 0.35, min: 243726, max: 609350 },
  { rate: 0.37, min: 609351, max: Infinity },
];

/**
 * 2024 Federal Tax Brackets (Married Filing Jointly)
 */
export const TAX_BRACKETS_MARRIED_2024 = [
  { rate: 0.10, min: 0, max: 23200 },
  { rate: 0.12, min: 23201, max: 94300 },
  { rate: 0.22, min: 94301, max: 201050 },
  { rate: 0.24, min: 201051, max: 383900 },
  { rate: 0.32, min: 383901, max: 487450 },
  { rate: 0.35, min: 487451, max: 731200 },
  { rate: 0.37, min: 731201, max: Infinity },
];

/**
 * Standard Deduction 2024
 */
export const STANDARD_DEDUCTION_2024 = {
  single: 14600,
  married: 29200,
};

/**
 * SALT Deduction Cap
 * (State and Local Taxes, including property tax)
 */
export const SALT_CAP = 10000;

/**
 * Helper function to calculate marginal tax rate
 */
export function getMarginalTaxRate(
  income: number,
  filingStatus: 'single' | 'married' = 'single'
): number {
  const brackets =
    filingStatus === 'single'
      ? TAX_BRACKETS_SINGLE_2024
      : TAX_BRACKETS_MARRIED_2024;

  for (const bracket of brackets) {
    if (income >= bracket.min && income <= bracket.max) {
      return bracket.rate;
    }
  }

  return 0.37; // Highest bracket
}

/**
 * Helper function to calculate effective tax rate
 * (This is more accurate than marginal rate for total tax calculation)
 */
export function getEffectiveTaxRate(
  income: number,
  filingStatus: 'single' | 'married' = 'single'
): number {
  const brackets =
    filingStatus === 'single'
      ? TAX_BRACKETS_SINGLE_2024
      : TAX_BRACKETS_MARRIED_2024;

  let totalTax = 0;
  let remainingIncome = income;

  for (let i = 0; i < brackets.length; i++) {
    const bracket = brackets[i];
    const nextMin = brackets[i + 1]?.min || Infinity;

    if (remainingIncome <= 0) break;

    const taxableInThisBracket = Math.min(
      remainingIncome,
      nextMin - bracket.min
    );

    totalTax += taxableInThisBracket * bracket.rate;
    remainingIncome -= taxableInThisBracket;
  }

  return totalTax / income;
}

/**
 * PMI (Private Mortgage Insurance) calculation
 * Required when down payment < 20%
 */
export function calculatePMI(loanAmount: number, downPaymentPercent: number): number {
  if (downPaymentPercent >= 0.20) {
    return 0; // No PMI if 20%+ down
  }

  // PMI typically ranges from 0.5% to 1.5% of loan amount annually
  // Lower down payment = higher PMI
  let pmiRate: number;

  if (downPaymentPercent < 0.05) {
    pmiRate = 0.015; // 1.5% for < 5% down
  } else if (downPaymentPercent < 0.10) {
    pmiRate = 0.01; // 1.0% for 5-10% down
  } else if (downPaymentPercent < 0.15) {
    pmiRate = 0.007; // 0.7% for 10-15% down
  } else {
    pmiRate = 0.005; // 0.5% for 15-20% down
  }

  return loanAmount * pmiRate / 12; // Return monthly PMI
}

export default DEFAULT_MARKET_ASSUMPTIONS;
