/**
 * Rent vs. Buy Comparison Engine
 *
 * This is the main calculation engine that compares renting vs. buying
 * over time and generates net worth projections for both scenarios.
 */

import type { UserInputs } from '../../types/inputs';
import type {
  YearlySnapshot,
  MonthlyCosts,
  BreakEven,
  CalculationResults,
} from '../../types/results';
import {
  calculateMonthlyPayment,
  calculatePrincipalPaid,
  calculateInterestPaid,
  calculatePMI,
} from './mortgage';
import {
  calculatePortfolioValue,
  calculateRentAfterYears,
  calculateTotalRentPaid,
} from './investment';
import { calculateTotalTaxBenefit } from './taxes';
import { DEFAULT_MARKET_ASSUMPTIONS } from '../../data/defaultAssumptions';

/**
 * Calculate net worth projection for buying scenario
 *
 * @param inputs - User inputs
 * @param metroData - Metro area specific data
 * @param year - Year to calculate (0 = now, 1 = after 1 year, etc.)
 * @returns Net worth after N years if buying
 */
export function calculateBuyNetWorth(
  homePrice: number,
  downPayment: number,
  mortgageRate: number,
  propertyTaxRate: number,
  homeInsuranceRate: number,
  maintenanceRate: number,
  appreciationRate: number,
  closingCostRate: number,
  sellingCostRate: number,
  year: number,
  investmentRate: number
): {
  netWorth: number;
  homeValue: number;
  homeEquity: number;
  principalPaid: number;
  opportunityCost: number;
} {
  const loanAmount = homePrice - downPayment;

  // Home value after appreciation
  const homeValue = homePrice * Math.pow(1 + appreciationRate, year);

  // Principal paid down over time
  const principalPaid = calculatePrincipalPaid(loanAmount, mortgageRate, year);

  // Remaining mortgage balance
  const remainingBalance = loanAmount - principalPaid;

  // Home equity = current value - remaining mortgage - transaction costs
  const transactionCosts = homePrice * closingCostRate + homeValue * sellingCostRate;
  const homeEquity = homeValue - remainingBalance - transactionCosts;

  // Opportunity cost: down payment could have been invested
  const downPaymentGrowth = downPayment * Math.pow(1 + investmentRate, year);
  const opportunityCost = downPaymentGrowth - downPayment;

  // Net worth = home equity - opportunity cost
  const netWorth = homeEquity - opportunityCost;

  return {
    netWorth,
    homeValue,
    homeEquity,
    principalPaid,
    opportunityCost,
  };
}

/**
 * Calculate net worth projection for renting scenario
 *
 * @param currentRent - Current monthly rent
 * @param downPaymentSaved - Money saved for down payment
 * @param monthlySavings - Extra money available to invest monthly
 * @param rentIncreaseRate - Annual rent increase rate
 * @param investmentRate - Expected investment return rate
 * @param year - Year to calculate
 * @returns Net worth after N years if renting
 */
export function calculateRentNetWorth(
  currentRent: number,
  downPaymentSaved: number,
  monthlySavings: number,
  rentIncreaseRate: number,
  investmentRate: number,
  year: number
): {
  netWorth: number;
  portfolioValue: number;
  totalRentPaid: number;
} {
  // Investment portfolio value (down payment + monthly contributions)
  const portfolioValue = calculatePortfolioValue(
    downPaymentSaved,
    monthlySavings,
    investmentRate,
    year
  );

  // Total rent paid
  const totalRentPaid = calculateTotalRentPaid(
    currentRent,
    rentIncreaseRate,
    year
  );

  // Net worth = portfolio value (rent paid is already factored into monthly savings)
  const netWorth = portfolioValue;

  return {
    netWorth,
    portfolioValue,
    totalRentPaid,
  };
}

/**
 * Calculate monthly costs for both scenarios
 */
export function calculateMonthlyCosts(
  homePrice: number,
  downPayment: number,
  mortgageRate: number,
  propertyTaxRate: number,
  homeInsuranceRate: number,
  maintenanceRate: number,
  hoaFees: number,
  currentRent: number,
  renterInsuranceAnnual: number
): MonthlyCosts {
  const loanAmount = homePrice - downPayment;
  const downPaymentPercent = downPayment / homePrice;

  const principalAndInterest = calculateMonthlyPayment(loanAmount, mortgageRate);
  const propertyTax = (homePrice * propertyTaxRate) / 12;
  const homeInsurance = (homePrice * homeInsuranceRate) / 12;
  const maintenance = (homePrice * maintenanceRate) / 12;
  const pmi = calculatePMI(loanAmount, downPaymentPercent);

  const buyTotal =
    principalAndInterest +
    propertyTax +
    homeInsurance +
    maintenance +
    pmi +
    hoaFees;

  const rentTotal = currentRent + renterInsuranceAnnual / 12;

  return {
    buy: {
      mortgage: principalAndInterest,
      propertyTax,
      homeInsurance,
      maintenance,
      hoa: hoaFees,
      pmi,
      total: buyTotal,
    },
    rent: {
      rent: currentRent,
      renterInsurance: renterInsuranceAnnual / 12,
      total: rentTotal,
    },
    monthlyDifference: buyTotal - rentTotal,
  };
}

/**
 * Find break-even point (year when buying becomes better than renting)
 */
export function findBreakEvenPoint(
  yearlySnapshots: YearlySnapshot[]
): BreakEven {
  for (let i = 0; i < yearlySnapshots.length; i++) {
    const snapshot = yearlySnapshots[i];

    if (snapshot.buyNetWorth > snapshot.rentNetWorth) {
      return {
        years: snapshot.year,
        found: true,
        buyerAhead: true,
        netWorthDifference: snapshot.netDifference,
      };
    }
  }

  // No break-even found within timeframe
  const lastSnapshot = yearlySnapshots[yearlySnapshots.length - 1];

  return {
    years: lastSnapshot.year,
    found: false,
    buyerAhead: lastSnapshot.buyNetWorth > lastSnapshot.rentNetWorth,
    netWorthDifference: lastSnapshot.netDifference,
  };
}

/**
 * Main calculation function: Compare rent vs. buy over time
 *
 * This is the primary function that generates the complete comparison.
 */
export function calculateRentVsBuy(
  inputs: UserInputs,
  propertyTaxRate: number,
  homeInsuranceRate: number
): CalculationResults {
  const {
    currentRent,
    targetHomePrice,
    downPayment,
    yearsInHome,
    mortgageRate,
    homeAppreciationRate,
    investmentReturnRate,
    annualIncome,
  } = inputs;

  // Get market assumptions
  const {
    maintenanceRate,
    closingCostRate,
    sellingCostRate,
    rentIncreaseRate,
    renterInsuranceAnnual,
  } = DEFAULT_MARKET_ASSUMPTIONS;

  // Calculate monthly costs
  const monthlyCosts = calculateMonthlyCosts(
    targetHomePrice,
    downPayment,
    mortgageRate,
    propertyTaxRate,
    homeInsuranceRate,
    maintenanceRate,
    0, // HOA fees (can add later)
    currentRent,
    renterInsuranceAnnual
  );

  // Calculate monthly savings when renting (if any)
  const monthlySavings = Math.max(
    0,
    monthlyCosts.buy.total - monthlyCosts.rent.total
  );

  // Generate year-by-year projections
  const yearlyProjections: YearlySnapshot[] = [];

  for (let year = 0; year <= yearsInHome; year++) {
    const buyScenario = calculateBuyNetWorth(
      targetHomePrice,
      downPayment,
      mortgageRate,
      propertyTaxRate,
      homeInsuranceRate,
      maintenanceRate,
      homeAppreciationRate,
      closingCostRate,
      sellingCostRate,
      year,
      investmentReturnRate
    );

    const rentScenario = calculateRentNetWorth(
      currentRent,
      downPayment,
      monthlySavings,
      rentIncreaseRate,
      investmentReturnRate,
      year
    );

    yearlyProjections.push({
      year,
      buyNetWorth: buyScenario.netWorth,
      homeEquity: buyScenario.homeEquity,
      principalPaid: buyScenario.principalPaid,
      homeValue: buyScenario.homeValue,
      rentNetWorth: rentScenario.netWorth,
      investmentPortfolio: rentScenario.portfolioValue,
      buyCumulativeCost: 0, // TODO: Calculate cumulative costs
      rentCumulativeCost: rentScenario.totalRentPaid,
      netDifference: buyScenario.netWorth - rentScenario.netWorth,
    });
  }

  // Find break-even point
  const breakEven = findBreakEvenPoint(yearlyProjections);

  // Determine recommendation
  const finalSnapshot = yearlyProjections[yearlyProjections.length - 1];
  const recommendBuying = finalSnapshot.buyNetWorth > finalSnapshot.rentNetWorth;
  const difference = Math.abs(finalSnapshot.netDifference);

  // Confidence based on magnitude of difference
  let confidence: 'high' | 'medium' | 'low';
  if (difference > 100000) {
    confidence = 'high';
  } else if (difference > 30000) {
    confidence = 'medium';
  } else {
    confidence = 'low';
  }

  // Placeholder tax benefits
  const taxBenefits = {
    mortgageInterestDeduction: 0,
    propertyTaxDeduction: 0,
    totalAnnualBenefit: 0,
    effectiveTaxRate: 0,
  };

  return {
    yearlyProjections,
    monthlyCosts,
    breakEven,
    taxBenefits,
    totalCostBuy: 0, // TODO
    totalCostRent: finalSnapshot.rentCumulativeCost,
    netWorthAfterTimeline: {
      buy: finalSnapshot.buyNetWorth,
      rent: finalSnapshot.rentNetWorth,
      difference: finalSnapshot.netDifference,
    },
    recommendBuying,
    confidence,
    sensitiveVariables: ['homeAppreciationRate', 'yearsInHome', 'investmentReturnRate'],
  };
}
