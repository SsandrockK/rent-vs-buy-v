/**
 * Interactive Assumptions Panel
 *
 * Live sliders that let users adjust assumptions and see
 * the chart update in real-time
 */

import { useState, useEffect } from 'react';
import { Slider } from './ui';

interface InteractiveAssumptionsProps {
  initialYears: number;
  initialMortgageRate: number;
  initialHomeAppreciation: number;
  initialInvestmentReturn: number;
  onAssumptionsChange: (assumptions: {
    yearsInHome: number;
    mortgageRate: number;
    homeAppreciationRate: number;
    investmentReturnRate: number;
  }) => void;
}

export function InteractiveAssumptions({
  initialYears,
  initialMortgageRate,
  initialHomeAppreciation,
  initialInvestmentReturn,
  onAssumptionsChange,
}: InteractiveAssumptionsProps) {
  const [years, setYears] = useState(initialYears);
  const [mortgageRate, setMortgageRate] = useState(initialMortgageRate);
  const [homeAppreciation, setHomeAppreciation] = useState(initialHomeAppreciation);
  const [investmentReturn, setInvestmentReturn] = useState(initialInvestmentReturn);

  // Notify parent when any value changes
  useEffect(() => {
    onAssumptionsChange({
      yearsInHome: years,
      mortgageRate,
      homeAppreciationRate: homeAppreciation,
      investmentReturnRate: investmentReturn,
    });
  }, [years, mortgageRate, homeAppreciation, investmentReturn, onAssumptionsChange]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-gray-900 text-sm">What-If Analysis</h3>
        <button
          onClick={() => {
            setYears(initialYears);
            setMortgageRate(initialMortgageRate);
            setHomeAppreciation(initialHomeAppreciation);
            setInvestmentReturn(initialInvestmentReturn);
          }}
          className="text-xs text-orange-600 hover:text-orange-700 font-medium"
        >
          Reset
        </button>
      </div>

      <div className="space-y-4 p-4 bg-orange-50 rounded-lg border border-orange-200">
        {/* Years slider - most important */}
        <div className="p-3 bg-white rounded-lg shadow-sm border border-orange-200">
          <div className="flex items-center gap-1 mb-2">
            <span className="text-sm">⭐</span>
            <span className="text-xs font-semibold text-orange-900">Most Important</span>
          </div>
          <Slider
            label="Years in Home"
            value={years}
            min={1}
            max={30}
            onValueChange={setYears}
            formatValue={(v) => `${v} year${v !== 1 ? 's' : ''}`}
            helperText="How long to stay?"
          />
        </div>

        {/* Other sliders */}
        <Slider
          label="Mortgage Rate"
          value={mortgageRate}
          min={0.03}
          max={0.10}
          step={0.001}
          onValueChange={setMortgageRate}
          formatValue={(v) => `${(v * 100).toFixed(2)}%`}
          helperText="30-year fixed"
        />

        <Slider
          label="Home Appreciation"
          value={homeAppreciation}
          min={0}
          max={0.12}
          step={0.001}
          onValueChange={setHomeAppreciation}
          formatValue={(v) => `${(v * 100).toFixed(1)}%/year`}
          helperText="Annual home value growth"
        />

        <Slider
          label="Investment Return"
          value={investmentReturn}
          min={0.03}
          max={0.12}
          step={0.001}
          onValueChange={setInvestmentReturn}
          formatValue={(v) => `${(v * 100).toFixed(1)}%/year`}
          helperText="Return on rent savings"
        />
      </div>

      <div className="text-xs text-gray-500 text-center px-2">
        💡 Adjust sliders to see how assumptions change the outcome
      </div>
    </div>
  );
}
