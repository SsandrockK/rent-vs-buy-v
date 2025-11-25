/**
 * Calculator Store
 *
 * Simple Zustand store for managing calculator state
 */

import { create } from 'zustand';
import type { UserInputs } from '../types/inputs';
import { DEFAULT_MARKET_ASSUMPTIONS } from '../data/defaultAssumptions';

interface CalculatorState {
  // Current step in the flow
  currentStep: number;

  // User inputs
  inputs: Partial<UserInputs>;

  // Actions
  setInput: <K extends keyof UserInputs>(key: K, value: UserInputs[K]) => void;
  setInputs: (inputs: Partial<UserInputs>) => void;
  nextStep: () => void;
  prevStep: () => void;
  goToStep: (step: number) => void;
  reset: () => void;
}

const initialInputs: Partial<UserInputs> = {
  buyingNow: true,
  yearsInHome: 10,
  mortgageRate: DEFAULT_MARKET_ASSUMPTIONS.mortgageRate,
  investmentReturnRate: DEFAULT_MARKET_ASSUMPTIONS.investmentReturn,
  filingStatus: 'single',
};

export const useCalculatorStore = create<CalculatorState>((set) => ({
  currentStep: 0,
  inputs: initialInputs,

  setInput: (key, value) =>
    set((state) => ({
      inputs: { ...state.inputs, [key]: value },
    })),

  setInputs: (newInputs) =>
    set((state) => ({
      inputs: { ...state.inputs, ...newInputs },
    })),

  nextStep: () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    set((state) => ({
      currentStep: state.currentStep + 1,
    }));
  },

  prevStep: () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    set((state) => ({
      currentStep: Math.max(0, state.currentStep - 1),
    }));
  },

  goToStep: (step) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    set(() => ({
      currentStep: step,
    }));
  },

  reset: () =>
    set(() => ({
      currentStep: 0,
      inputs: initialInputs,
    })),
}));
