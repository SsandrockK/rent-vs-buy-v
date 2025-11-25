/**
 * Tax Benefit Calculations
 *
 * Calculate tax benefits from homeownership, particularly
 * mortgage interest deduction and property tax deduction (SALT cap)
 */

import {
  getMarginalTaxRate,
  STANDARD_DEDUCTION_2024,
  SALT_CAP,
} from '../../data/defaultAssumptions';

/**
 * Calculate mortgage interest deduction benefit
 *
 * The benefit depends on whether itemizing deductions exceeds the standard deduction.
 * Post-2017 tax law changes reduced this benefit for many homeowners.
 *
 * @param annualMortgageInterest - Total mortgage interest paid in a year
 * @param annualPropertyTax - Property tax paid (subject to SALT cap)
 * @param income - Annual income
 * @param filingStatus - 'single' or 'married'
 * @returns Annual tax savings from mortgage interest deduction
 */
export function calculateMortgageInterestDeduction(
  annualMortgageInterest: number,
  annualPropertyTax: number,
  income: number,
  filingStatus: 'single' | 'married' = 'single'
): number {
  const marginalRate = getMarginalTaxRate(income, filingStatus);
  const standardDeduction =
    filingStatus === 'single'
      ? STANDARD_DEDUCTION_2024.single
      : STANDARD_DEDUCTION_2024.married;

  // Property tax is capped at $10,000 (SALT cap)
  const deductiblePropertyTax = Math.min(annualPropertyTax, SALT_CAP);

  // Total itemized deductions (mortgage interest + property tax)
  const itemizedDeductions = annualMortgageInterest + deductiblePropertyTax;

  // Only benefit if itemizing exceeds standard deduction
  if (itemizedDeductions <= standardDeduction) {
    return 0; // Better to take standard deduction
  }

  // Benefit is the difference between itemized and standard, times marginal rate
  const extraDeduction = itemizedDeductions - standardDeduction;
  return extraDeduction * marginalRate;
}

/**
 * Calculate total annual tax benefit from homeownership
 *
 * @param annualMortgageInterest - Mortgage interest paid
 * @param annualPropertyTax - Property tax paid
 * @param income - Annual income
 * @param filingStatus - Filing status
 * @returns Total annual tax savings
 */
export function calculateTotalTaxBenefit(
  annualMortgageInterest: number,
  annualPropertyTax: number,
  income: number,
  filingStatus: 'single' | 'married' = 'single'
): number {
  return calculateMortgageInterestDeduction(
    annualMortgageInterest,
    annualPropertyTax,
    income,
    filingStatus
  );
}

/**
 * Calculate tax benefits over multiple years
 *
 * Note: Interest payments decrease over time as principal is paid down,
 * so tax benefits also decrease over time.
 *
 * @param annualInterestPayments - Array of annual interest for each year
 * @param annualPropertyTax - Property tax (can change with home value)
 * @param income - Annual income
 * @param filingStatus - Filing status
 * @returns Array of {year, benefit} objects
 */
export function calculateTaxBenefitsByYear(
  annualInterestPayments: number[],
  annualPropertyTax: number,
  income: number,
  filingStatus: 'single' | 'married' = 'single'
): Array<{ year: number; benefit: number }> {
  return annualInterestPayments.map((interest, index) => ({
    year: index + 1,
    benefit: calculateTotalTaxBenefit(
      interest,
      annualPropertyTax,
      income,
      filingStatus
    ),
  }));
}

/**
 * Check if user should itemize deductions
 *
 * @param annualMortgageInterest - Mortgage interest paid
 * @param annualPropertyTax - Property tax paid
 * @param filingStatus - Filing status
 * @returns True if itemizing is beneficial
 */
export function shouldItemize(
  annualMortgageInterest: number,
  annualPropertyTax: number,
  filingStatus: 'single' | 'married' = 'single'
): boolean {
  const standardDeduction =
    filingStatus === 'single'
      ? STANDARD_DEDUCTION_2024.single
      : STANDARD_DEDUCTION_2024.married;

  const deductiblePropertyTax = Math.min(annualPropertyTax, SALT_CAP);
  const itemizedDeductions = annualMortgageInterest + deductiblePropertyTax;

  return itemizedDeductions > standardDeduction;
}

/**
 * Calculate effective monthly tax savings from homeownership
 *
 * This breaks down annual tax benefits into a monthly figure,
 * useful for comparing to monthly rent costs.
 *
 * @param annualMortgageInterest - Mortgage interest paid
 * @param annualPropertyTax - Property tax paid
 * @param income - Annual income
 * @param filingStatus - Filing status
 * @returns Monthly tax savings
 */
export function calculateMonthlyTaxSavings(
  annualMortgageInterest: number,
  annualPropertyTax: number,
  income: number,
  filingStatus: 'single' | 'married' = 'single'
): number {
  const annualBenefit = calculateTotalTaxBenefit(
    annualMortgageInterest,
    annualPropertyTax,
    income,
    filingStatus
  );

  return annualBenefit / 12;
}
