/**
 * Step 3: Results
 *
 * Shows the comparison results
 */

import { useMemo, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Button, Card, CardHeader, CardContent, Tooltip, AnimatedNumber } from '../ui';
import { useCalculatorStore } from '../../store/calculatorStore';
import { calculateRentVsBuy } from '../../utils/calculations';
import { METRO_AREAS_WITH_RATIOS } from '../../data/metroAreas';
import { NetWorthChart } from '../NetWorthChart';
import { InteractiveAssumptions } from '../InteractiveAssumptions';
import type { UserInputs } from '../../types/inputs';

export function Step3Results() {
  const { inputs, prevStep, reset } = useCalculatorStore();

  const selectedMetro = METRO_AREAS_WITH_RATIOS.find(m => m.id === inputs.metroId);

  // State for interactive assumptions
  const [liveAssumptions, setLiveAssumptions] = useState({
    yearsInHome: inputs.yearsInHome || 7,
    mortgageRate: inputs.mortgageRate || 0.07,
    homeAppreciationRate: inputs.homeAppreciationRate || 0.04,
    investmentReturnRate: inputs.investmentReturnRate || 0.07,
  });

  // Handle assumptions changes
  const handleAssumptionsChange = useCallback((newAssumptions: typeof liveAssumptions) => {
    setLiveAssumptions(newAssumptions);
  }, []);

  // Calculate results with live assumptions
  const results = useMemo(() => {
    if (!selectedMetro || !inputs.targetHomePrice) {
      return null;
    }

    return calculateRentVsBuy(
      {
        ...inputs,
        ...liveAssumptions,
      } as UserInputs,
      selectedMetro.propertyTaxRate,
      selectedMetro.homeInsuranceRate
    );
  }, [inputs, selectedMetro, liveAssumptions]);

  if (!results || !selectedMetro) {
    return (
      <Card>
        <CardHeader>Results</CardHeader>
        <CardContent>
          <p className="text-gray-600">Please complete all previous steps</p>
          <Button onClick={prevStep} className="mt-4">← Back</Button>
        </CardContent>
      </Card>
    );
  }

  const winner = results.recommendBuying ? 'buying' : 'renting';
  const winnerColor = results.recommendBuying ? 'green' : 'purple';

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
    >
      <Card>
      <CardHeader>Your Results</CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Hero Result */}
          <motion.div
            className={`p-6 bg-gradient-to-r from-${winnerColor}-50 to-${winnerColor}-100 rounded-xl shadow-lg`}
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <div className="text-center">
              <p className="text-lg text-gray-700 mb-2">After {liveAssumptions.yearsInHome} years in {selectedMetro.name}:</p>
              <p className={`text-4xl font-bold text-${winnerColor}-900 mb-2`}>
                {results.recommendBuying ? 'Buying' : 'Renting'} Comes Out Ahead
              </p>
              <p className="text-2xl font-semibold text-gray-700">
                by $<AnimatedNumber
                  value={Math.abs(results.netWorthAfterTimeline.difference)}
                  duration={1.2}
                  decimals={0}
                />
              </p>
            </div>
          </motion.div>

          {/* Interactive Chart & What-If Analysis Side-by-Side */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Chart - takes 2 columns (65%) */}
            <div className="lg:col-span-2">
              <h3 className="font-semibold text-gray-900 mb-4">Net Worth Over Time</h3>
              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <NetWorthChart
                  yearlyData={results.yearlyProjections}
                  yearsInHome={liveAssumptions.yearsInHome}
                  recommendBuying={results.recommendBuying}
                />
              </div>
            </div>

            {/* Interactive What-If Sliders - takes 1 column (35%) */}
            <div className="lg:col-span-1">
              <InteractiveAssumptions
                initialYears={inputs.yearsInHome || 7}
                initialMortgageRate={inputs.mortgageRate || 0.07}
                initialHomeAppreciation={inputs.homeAppreciationRate || 0.04}
                initialInvestmentReturn={inputs.investmentReturnRate || 0.07}
                onAssumptionsChange={handleAssumptionsChange}
              />
            </div>
          </div>

          {/* Net Worth Comparison */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Net Worth After {liveAssumptions.yearsInHome} Years</h3>
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                className={`p-4 rounded-lg transition-all ${results.recommendBuying ? 'bg-green-50 border-2 border-green-500 shadow-md' : 'bg-gray-50 hover:shadow-sm'}`}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <p className="text-sm text-gray-600">If You Buy</p>
                <p className="text-2xl font-bold text-gray-900">
                  $<AnimatedNumber
                    value={results.netWorthAfterTimeline.buy}
                    duration={1}
                    decimals={0}
                  />
                </p>
              </motion.div>
              <motion.div
                className={`p-4 rounded-lg transition-all ${!results.recommendBuying ? 'bg-purple-50 border-2 border-purple-500 shadow-md' : 'bg-gray-50 hover:shadow-sm'}`}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <p className="text-sm text-gray-600">If You Rent</p>
                <p className="text-2xl font-bold text-gray-900">
                  $<AnimatedNumber
                    value={results.netWorthAfterTimeline.rent}
                    duration={1}
                    decimals={0}
                  />
                </p>
              </motion.div>
            </div>
          </div>

          {/* Break-Even */}
          {results.breakEven.found && (
            <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
              <p className="text-sm text-gray-700">
                <strong>Break-even point:</strong> {results.breakEven.years} years
              </p>
              <p className="text-xs text-gray-600 mt-1">
                This is when buying starts to pull ahead of renting
              </p>
            </div>
          )}

          {/* Monthly Costs */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Monthly Costs</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 border rounded-lg">
                <p className="text-sm font-medium text-gray-700 mb-2">Buying</p>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Mortgage (P&I):</span>
                    <span>${results.monthlyCosts.buy.mortgage.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Property Tax:</span>
                    <span>${results.monthlyCosts.buy.propertyTax.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Insurance:</span>
                    <span>${results.monthlyCosts.buy.homeInsurance.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 flex items-center gap-1">
                      Maintenance:
                      <Tooltip content="Estimated at 1% of home value annually, the industry standard for routine repairs and upkeep (HVAC, appliances, roof, etc.)." />
                    </span>
                    <span>${results.monthlyCosts.buy.maintenance.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                  </div>
                  {results.monthlyCosts.buy.pmi > 0 && (
                    <div className="flex justify-between">
                      <span className="text-gray-600 flex items-center gap-1">
                        PMI:
                        <Tooltip content="Private Mortgage Insurance is required when down payment is less than 20%. It protects the lender if you default. PMI typically costs 0.5-1.5% of loan amount annually and can be removed once you reach 20% equity." />
                      </span>
                      <span>${results.monthlyCosts.buy.pmi.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                    </div>
                  )}
                  <div className="flex justify-between border-t pt-1 font-bold">
                    <span>Total:</span>
                    <span>${results.monthlyCosts.buy.total.toLocaleString(undefined, { maximumFractionDigits: 0 })}/mo</span>
                  </div>
                </div>
              </div>

              <div className="p-4 border rounded-lg">
                <p className="text-sm font-medium text-gray-700 mb-2">Renting</p>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Rent:</span>
                    <span>${results.monthlyCosts.rent.rent.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Insurance:</span>
                    <span>${results.monthlyCosts.rent.renterInsurance.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                  </div>
                  <div className="flex justify-between border-t pt-1 font-bold">
                    <span>Total:</span>
                    <span>${results.monthlyCosts.rent.total.toLocaleString(undefined, { maximumFractionDigits: 0 })}/mo</span>
                  </div>
                  <div className="mt-3 pt-3 border-t">
                    <div className="flex justify-between text-green-700">
                      <span>Monthly Savings:</span>
                      <span className="font-semibold">
                        ${Math.max(0, results.monthlyCosts.buy.total - results.monthlyCosts.rent.total).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      (Invested at {((inputs.investmentReturnRate || 0) * 100).toFixed(1)}% return)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-between pt-4">
            <Button variant="outline" onClick={prevStep}>
              ← Adjust Assumptions
            </Button>
            <Button variant="secondary" onClick={reset}>
              Start Over
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
    </motion.div>
  );
}
