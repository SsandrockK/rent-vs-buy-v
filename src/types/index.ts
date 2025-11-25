/**
 * Central type exports
 *
 * Import all types from this file for convenience
 */

// Location and market data types
export type { MetroArea, DataSource, MarketAssumptions, MetroDataResponse, MarketDataResponse } from './location';

// User input types
export type { UserInputs, InputValidation } from './inputs';
export { DEFAULT_USER_INPUTS, INPUT_VALIDATION_RULES } from './inputs';

// Results and calculation types
export type {
  YearlySnapshot,
  MonthlyCosts,
  BreakEven,
  TaxBenefits,
  CalculationResults,
  SensitivityResult,
  Recommendation,
} from './results';
