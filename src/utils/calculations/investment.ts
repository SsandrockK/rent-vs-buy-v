/**
 * Investment Growth Calculations
 *
 * Functions for calculating investment portfolio growth over time,
 * including compound interest and regular contributions.
 */

/**
 * Calculate future value of a lump sum investment with compound interest
 *
 * Formula: FV = PV * (1 + r)^t
 *
 * @param principal - Initial investment amount
 * @param annualRate - Annual return rate as decimal (e.g., 0.07 for 7%)
 * @param years - Number of years
 * @returns Future value
 */
export function calculateCompoundGrowth(
  principal: number,
  annualRate: number,
  years: number
): number {
  return principal * Math.pow(1 + annualRate, years);
}

/**
 * Calculate future value with regular monthly contributions
 *
 * Formula: FV = P * (((1 + r)^n - 1) / r)
 * Where:
 *   P = Monthly payment
 *   r = Monthly interest rate
 *   n = Number of months
 *
 * @param monthlyContribution - Amount added each month
 * @param annualRate - Annual return rate as decimal
 * @param years - Number of years
 * @returns Future value of contributions
 */
export function calculateFutureValueOfContributions(
  monthlyContribution: number,
  annualRate: number,
  years: number
): number {
  if (monthlyContribution <= 0) return 0;
  if (annualRate <= 0) return monthlyContribution * years * 12;

  const monthlyRate = annualRate / 12;
  const numMonths = years * 12;

  const futureValue =
    monthlyContribution *
    ((Math.pow(1 + monthlyRate, numMonths) - 1) / monthlyRate);

  return futureValue;
}

/**
 * Calculate total portfolio value after N years
 * Includes initial lump sum + regular contributions + compound growth
 *
 * @param initialInvestment - Starting amount (e.g., down payment saved)
 * @param monthlyContribution - Regular monthly additions
 * @param annualRate - Annual return rate as decimal
 * @param years - Number of years
 * @returns Total portfolio value
 */
export function calculatePortfolioValue(
  initialInvestment: number,
  monthlyContribution: number,
  annualRate: number,
  years: number
): number {
  // Growth of initial investment
  const initialGrowth = calculateCompoundGrowth(
    initialInvestment,
    annualRate,
    years
  );

  // Growth of monthly contributions
  const contributionsGrowth = calculateFutureValueOfContributions(
    monthlyContribution,
    annualRate,
    years
  );

  return initialGrowth + contributionsGrowth;
}

/**
 * Calculate portfolio value year by year
 *
 * @param initialInvestment - Starting amount
 * @param monthlyContribution - Regular monthly additions
 * @param annualRate - Annual return rate as decimal
 * @param maxYears - Maximum number of years to calculate
 * @returns Array of {year, value} objects
 */
export function calculatePortfolioGrowthByYear(
  initialInvestment: number,
  monthlyContribution: number,
  annualRate: number,
  maxYears: number
): Array<{ year: number; value: number }> {
  const growth: Array<{ year: number; value: number }> = [];

  for (let year = 0; year <= maxYears; year++) {
    const value = calculatePortfolioValue(
      initialInvestment,
      monthlyContribution,
      annualRate,
      year
    );

    growth.push({ year, value });
  }

  return growth;
}

/**
 * Calculate rent with annual increases
 *
 * @param initialRent - Starting monthly rent
 * @param annualIncrease - Annual rent increase rate as decimal (e.g., 0.035 for 3.5%)
 * @param years - Number of years
 * @returns Monthly rent after N years
 */
export function calculateRentAfterYears(
  initialRent: number,
  annualIncrease: number,
  years: number
): number {
  return initialRent * Math.pow(1 + annualIncrease, years);
}

/**
 * Calculate total rent paid over N years with annual increases
 *
 * @param initialRent - Starting monthly rent
 * @param annualIncrease - Annual rent increase rate as decimal
 * @param years - Number of years
 * @returns Total rent paid
 */
export function calculateTotalRentPaid(
  initialRent: number,
  annualIncrease: number,
  years: number
): number {
  let totalRent = 0;

  for (let year = 1; year <= years; year++) {
    const yearlyRent =
      initialRent * Math.pow(1 + annualIncrease, year - 1) * 12;
    totalRent += yearlyRent;
  }

  return totalRent;
}

/**
 * Calculate opportunity cost of using funds for down payment vs. investing
 *
 * Shows what the down payment could have grown to if invested instead
 *
 * @param downPayment - Amount used for down payment
 * @param annualRate - Investment return rate as decimal
 * @param years - Number of years
 * @returns Opportunity cost (what you gave up)
 */
export function calculateOpportunityCost(
  downPayment: number,
  annualRate: number,
  years: number
): number {
  const couldHaveBeenWorth = calculateCompoundGrowth(
    downPayment,
    annualRate,
    years
  );

  // Opportunity cost is what you could have had minus what you used
  return couldHaveBeenWorth - downPayment;
}
