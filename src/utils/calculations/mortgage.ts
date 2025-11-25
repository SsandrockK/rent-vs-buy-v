/**
 * Mortgage Calculation Functions
 *
 * These pure functions handle all mortgage-related calculations:
 * - Monthly payment calculation
 * - Amortization schedule generation
 * - Principal vs. interest breakdown
 * - PMI calculations
 */

/**
 * Calculate monthly mortgage payment (Principal + Interest only)
 *
 * Formula: M = P[r(1+r)^n]/[(1+r)^n-1]
 * Where:
 *   M = Monthly payment
 *   P = Principal (loan amount)
 *   r = Monthly interest rate (annual rate / 12)
 *   n = Number of payments (years * 12)
 *
 * @param principal - Loan amount (home price - down payment)
 * @param annualRate - Annual interest rate as decimal (e.g., 0.07 for 7%)
 * @param years - Loan term in years (typically 30)
 * @returns Monthly principal + interest payment
 */
export function calculateMonthlyPayment(
  principal: number,
  annualRate: number,
  years: number = 30
): number {
  if (principal <= 0) return 0;
  if (annualRate <= 0) return principal / (years * 12); // No interest case

  const monthlyRate = annualRate / 12;
  const numPayments = years * 12;

  const payment =
    principal *
    (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) /
    (Math.pow(1 + monthlyRate, numPayments) - 1);

  return payment;
}

/**
 * Single amortization period breakdown
 */
export interface AmortizationPeriod {
  period: number; // Payment number (1-360 for 30-year)
  payment: number; // Total payment amount
  principal: number; // Principal portion
  interest: number; // Interest portion
  balance: number; // Remaining balance after payment
}

/**
 * Generate complete amortization schedule
 *
 * @param loanAmount - Initial loan amount
 * @param annualRate - Annual interest rate as decimal
 * @param years - Loan term in years
 * @returns Array of amortization periods
 */
export function generateAmortizationSchedule(
  loanAmount: number,
  annualRate: number,
  years: number = 30
): AmortizationPeriod[] {
  const monthlyPayment = calculateMonthlyPayment(loanAmount, annualRate, years);
  const monthlyRate = annualRate / 12;
  const numPayments = years * 12;

  const schedule: AmortizationPeriod[] = [];
  let remainingBalance = loanAmount;

  for (let period = 1; period <= numPayments; period++) {
    const interestPayment = remainingBalance * monthlyRate;
    const principalPayment = monthlyPayment - interestPayment;

    remainingBalance -= principalPayment;

    // Avoid negative balance due to floating point precision
    if (remainingBalance < 0.01) {
      remainingBalance = 0;
    }

    schedule.push({
      period,
      payment: monthlyPayment,
      principal: principalPayment,
      interest: interestPayment,
      balance: remainingBalance,
    });
  }

  return schedule;
}

/**
 * Calculate total principal paid after N years
 *
 * @param loanAmount - Initial loan amount
 * @param annualRate - Annual interest rate as decimal
 * @param years - Number of years to calculate
 * @param loanTerm - Total loan term (default 30 years)
 * @returns Total principal paid down
 */
export function calculatePrincipalPaid(
  loanAmount: number,
  annualRate: number,
  years: number,
  loanTerm: number = 30
): number {
  const schedule = generateAmortizationSchedule(loanAmount, annualRate, loanTerm);
  const monthsElapsed = Math.min(years * 12, schedule.length);

  let totalPrincipal = 0;
  for (let i = 0; i < monthsElapsed; i++) {
    totalPrincipal += schedule[i].principal;
  }

  return totalPrincipal;
}

/**
 * Calculate total interest paid after N years
 *
 * @param loanAmount - Initial loan amount
 * @param annualRate - Annual interest rate as decimal
 * @param years - Number of years to calculate
 * @param loanTerm - Total loan term (default 30 years)
 * @returns Total interest paid
 */
export function calculateInterestPaid(
  loanAmount: number,
  annualRate: number,
  years: number,
  loanTerm: number = 30
): number {
  const schedule = generateAmortizationSchedule(loanAmount, annualRate, loanTerm);
  const monthsElapsed = Math.min(years * 12, schedule.length);

  let totalInterest = 0;
  for (let i = 0; i < monthsElapsed; i++) {
    totalInterest += schedule[i].interest;
  }

  return totalInterest;
}

/**
 * Calculate remaining mortgage balance after N years
 *
 * @param loanAmount - Initial loan amount
 * @param annualRate - Annual interest rate as decimal
 * @param years - Number of years elapsed
 * @param loanTerm - Total loan term (default 30 years)
 * @returns Remaining balance
 */
export function calculateRemainingBalance(
  loanAmount: number,
  annualRate: number,
  years: number,
  loanTerm: number = 30
): number {
  if (years >= loanTerm) return 0;

  const schedule = generateAmortizationSchedule(loanAmount, annualRate, loanTerm);
  const monthIndex = years * 12 - 1;

  if (monthIndex < 0) return loanAmount;
  if (monthIndex >= schedule.length) return 0;

  return schedule[monthIndex].balance;
}

/**
 * Calculate PMI (Private Mortgage Insurance) monthly cost
 *
 * PMI is required when down payment < 20%
 * Rate varies based on down payment percentage:
 * - < 5% down: 1.5% of loan amount annually
 * - 5-10% down: 1.0% of loan amount annually
 * - 10-15% down: 0.7% of loan amount annually
 * - 15-20% down: 0.5% of loan amount annually
 * - >= 20% down: No PMI
 *
 * @param loanAmount - Loan amount
 * @param downPaymentPercent - Down payment as percentage (0.15 = 15%)
 * @returns Monthly PMI cost
 */
export function calculatePMI(
  loanAmount: number,
  downPaymentPercent: number
): number {
  if (downPaymentPercent >= 0.20) {
    return 0; // No PMI if 20%+ down
  }

  let pmiRate: number;

  if (downPaymentPercent < 0.05) {
    pmiRate = 0.015; // 1.5%
  } else if (downPaymentPercent < 0.10) {
    pmiRate = 0.01; // 1.0%
  } else if (downPaymentPercent < 0.15) {
    pmiRate = 0.007; // 0.7%
  } else {
    pmiRate = 0.005; // 0.5%
  }

  return (loanAmount * pmiRate) / 12; // Monthly PMI
}

/**
 * Calculate total monthly housing payment (PITI + PMI + HOA)
 *
 * @param homePrice - Home purchase price
 * @param downPayment - Down payment amount
 * @param annualRate - Annual mortgage interest rate
 * @param propertyTaxRate - Annual property tax rate as decimal
 * @param homeInsuranceRate - Annual home insurance as % of home value
 * @param hoaFees - Monthly HOA fees (optional)
 * @returns Total monthly housing cost
 */
export function calculateTotalMonthlyPayment(
  homePrice: number,
  downPayment: number,
  annualRate: number,
  propertyTaxRate: number,
  homeInsuranceRate: number,
  hoaFees: number = 0
): {
  principalAndInterest: number;
  propertyTax: number;
  homeInsurance: number;
  pmi: number;
  hoa: number;
  total: number;
} {
  const loanAmount = homePrice - downPayment;
  const downPaymentPercent = downPayment / homePrice;

  const principalAndInterest = calculateMonthlyPayment(loanAmount, annualRate);
  const propertyTax = (homePrice * propertyTaxRate) / 12;
  const homeInsurance = (homePrice * homeInsuranceRate) / 12;
  const pmi = calculatePMI(loanAmount, downPaymentPercent);

  const total =
    principalAndInterest + propertyTax + homeInsurance + pmi + hoaFees;

  return {
    principalAndInterest,
    propertyTax,
    homeInsurance,
    pmi,
    hoa: hoaFees,
    total,
  };
}
