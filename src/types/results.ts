/**
 * Results Type Definitions
 *
 * These types define the output of our calculations
 */

/**
 * Net worth projection for a single year
 */
export interface YearlySnapshot {
  year: number;

  // Buy Scenario
  buyNetWorth: number; // Total net worth if buying
  homeEquity: number; // Equity in home (downpayment + principal + appreciation - selling costs)
  principalPaid: number; // Cumulative principal paid down
  homeValue: number; // Current home value with appreciation

  // Rent Scenario
  rentNetWorth: number; // Total net worth if renting
  investmentPortfolio: number; // Value of investment portfolio

  // Costs
  buyCumulativeCost: number; // Total spent on homeownership
  rentCumulativeCost: number; // Total spent on renting

  // Difference
  netDifference: number; // buyNetWorth - rentNetWorth
}

/**
 * Monthly cost breakdown
 */
export interface MonthlyCosts {
  // Buy Scenario
  buy: {
    mortgage: number; // Principal + interest
    propertyTax: number;
    homeInsurance: number;
    maintenance: number;
    hoa: number;
    pmi: number; // If down payment < 20%
    total: number;
  };

  // Rent Scenario
  rent: {
    rent: number;
    renterInsurance: number;
    total: number;
  };

  // Difference
  monthlyDifference: number; // buy.total - rent.total
}

/**
 * Break-even analysis
 */
export interface BreakEven {
  years: number; // Years until buying breaks even with renting
  found: boolean; // Whether a break-even point exists in the timeframe
  buyerAhead: boolean; // Is buyer ahead after the full timeline?
  netWorthDifference: number; // Difference at the break-even point
}

/**
 * Tax benefits calculation
 */
export interface TaxBenefits {
  mortgageInterestDeduction: number; // Annual tax savings from mortgage interest
  propertyTaxDeduction: number; // Limited by SALT cap
  totalAnnualBenefit: number; // Combined tax savings per year
  effectiveTaxRate: number; // User's effective tax rate
}

/**
 * Complete calculation results
 */
export interface CalculationResults {
  // Timeline projection
  yearlyProjections: YearlySnapshot[];

  // Summary metrics
  monthlyCosts: MonthlyCosts;
  breakEven: BreakEven;
  taxBenefits: TaxBenefits;

  // Key insights
  totalCostBuy: number; // Total cost over timeline
  totalCostRent: number; // Total cost over timeline
  netWorthAfterTimeline: {
    buy: number;
    rent: number;
    difference: number;
  };

  // Recommendation helpers
  recommendBuying: boolean;
  confidence: 'high' | 'medium' | 'low'; // Based on how close the scenarios are
  sensitiveVariables: string[]; // Which inputs have biggest impact
}

/**
 * Sensitivity analysis result
 */
export interface SensitivityResult {
  variable: string;
  impact: number; // How much this variable affects the outcome (in dollars)
  impactPercent: number; // Impact as percentage of total difference
}

/**
 * Recommendation data
 */
export interface Recommendation {
  choice: 'buy' | 'rent';
  confidence: 'high' | 'medium' | 'low';
  reasons: string[]; // Top 3 reasons for this recommendation
  caveats: string[]; // Important "however..." points
  breakEvenYears: number;
  netAdvantage: number; // Dollar advantage of recommended choice
}
