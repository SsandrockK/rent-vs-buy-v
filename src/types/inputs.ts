/**
 * User Input Type Definitions
 *
 * These types define the data users provide through the input screens
 */

export interface UserInputs {
  // Location & Context
  metroId: string;
  buyingNow: boolean; // true = buying now, false = planning to buy later

  // Financial Snapshot
  currentRent: number; // Monthly rent
  annualIncome: number; // Gross annual income
  downPayment: number; // Amount saved for down payment
  targetHomePrice: number; // Desired home price

  // Key Assumptions (adjustable by user)
  yearsInHome: number; // Expected years living in the home (CRITICAL)
  mortgageRate: number; // Annual interest rate as decimal (e.g., 0.07 for 7%)
  homeAppreciationRate: number; // Annual appreciation as decimal
  investmentReturnRate: number; // Expected investment return as decimal

  // Additional Context (can be added later)
  filingStatus?: 'single' | 'married';
  downPaymentPercent?: number; // Calculated from downPayment / targetHomePrice
}

/**
 * Default/Initial values for user inputs
 */
export const DEFAULT_USER_INPUTS: Partial<UserInputs> = {
  buyingNow: true,
  yearsInHome: 7, // National average
  filingStatus: 'single',
};

/**
 * Validation rules for user inputs
 */
export interface InputValidation {
  field: keyof UserInputs;
  min?: number;
  max?: number;
  required: boolean;
  errorMessage?: string;
}

export const INPUT_VALIDATION_RULES: InputValidation[] = [
  {
    field: 'currentRent',
    min: 0,
    max: 50000,
    required: true,
    errorMessage: 'Please enter your current monthly rent',
  },
  {
    field: 'annualIncome',
    min: 0,
    max: 10000000,
    required: true,
    errorMessage: 'Please enter your annual income',
  },
  {
    field: 'downPayment',
    min: 0,
    required: true,
    errorMessage: 'Please enter your down payment amount',
  },
  {
    field: 'targetHomePrice',
    min: 50000,
    max: 50000000,
    required: true,
    errorMessage: 'Please enter a target home price',
  },
  {
    field: 'yearsInHome',
    min: 1,
    max: 30,
    required: true,
    errorMessage: 'Please enter how long you plan to stay',
  },
  {
    field: 'mortgageRate',
    min: 0.01,
    max: 0.15,
    required: true,
    errorMessage: 'Mortgage rate must be between 1% and 15%',
  },
  {
    field: 'homeAppreciationRate',
    min: -0.05,
    max: 0.15,
    required: true,
    errorMessage: 'Appreciation rate must be between -5% and 15%',
  },
  {
    field: 'investmentReturnRate',
    min: 0.01,
    max: 0.15,
    required: true,
    errorMessage: 'Investment return must be between 1% and 15%',
  },
];
