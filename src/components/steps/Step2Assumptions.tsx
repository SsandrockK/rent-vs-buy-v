/**
 * Step 2: Key Assumptions
 *
 * User adjusts key variables that affect the calculation
 */

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button, Card, CardHeader, CardContent, Slider } from '../ui';
import { useCalculatorStore } from '../../store/calculatorStore';
import { DEFAULT_MARKET_ASSUMPTIONS } from '../../data/defaultAssumptions';
import { METRO_AREAS_WITH_RATIOS } from '../../data/metroAreas';

export function Step2Assumptions() {
  const { inputs, setInputs, nextStep, prevStep } = useCalculatorStore();

  const selectedMetro = METRO_AREAS_WITH_RATIOS.find(m => m.id === inputs.metroId);

  const [yearsInHome, setYearsInHome] = useState(inputs.yearsInHome || 10);
  const [mortgageRate, setMortgageRate] = useState(
    (inputs.mortgageRate || DEFAULT_MARKET_ASSUMPTIONS.mortgageRate) * 100
  );
  const [homeAppreciationRate, setHomeAppreciationRate] = useState(
    (inputs.homeAppreciationRate || selectedMetro?.appreciation10Year || 0.04) * 100
  );
  const [investmentReturnRate, setInvestmentReturnRate] = useState(
    (inputs.investmentReturnRate || DEFAULT_MARKET_ASSUMPTIONS.investmentReturn) * 100
  );

  const handleNext = () => {
    setInputs({
      yearsInHome,
      mortgageRate: mortgageRate / 100,
      homeAppreciationRate: homeAppreciationRate / 100,
      investmentReturnRate: investmentReturnRate / 100,
    });

    nextStep();
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
    >
      <Card>
      <CardHeader>Step 2: Key Assumptions</CardHeader>
      <CardContent>
        <div className="space-y-8">
          <p className="text-gray-600">
            Adjust these assumptions to match your expectations. We've pre-filled them with
            reasonable defaults based on {selectedMetro?.name || 'your area'}.
          </p>

          {/* Years in Home - MOST IMPORTANT */}
          <motion.div
            className="p-4 bg-orange-50 border-2 border-orange-300 rounded-lg"
            animate={{
              boxShadow: [
                '0 0 0 0 rgba(249, 115, 22, 0)',
                '0 0 0 8px rgba(249, 115, 22, 0.1)',
                '0 0 0 0 rgba(249, 115, 22, 0)',
              ],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 1,
            }}
          >
            <p className="text-sm font-medium text-orange-900 mb-3">
              ⭐ Most Important Factor
            </p>
            <Slider
              label="How long do you plan to stay?"
              value={yearsInHome}
              min={1}
              max={30}
              step={1}
              onValueChange={setYearsInHome}
              formatValue={(v) => `${v} year${v !== 1 ? 's' : ''}`}
              helperText="This heavily influences whether buying makes sense"
            />
          </motion.div>

          {/* Other Assumptions */}
          <div className="space-y-6">
            <Slider
              label="Mortgage Interest Rate"
              value={mortgageRate}
              min={2.5}
              max={10}
              step={0.1}
              onValueChange={setMortgageRate}
              formatValue={(v) => `${v.toFixed(1)}%`}
              helperText={`Current avg: ${(DEFAULT_MARKET_ASSUMPTIONS.mortgageRate * 100).toFixed(1)}%`}
            />

            <Slider
              label="Expected Home Appreciation"
              value={homeAppreciationRate}
              min={-2}
              max={10}
              step={0.1}
              onValueChange={setHomeAppreciationRate}
              formatValue={(v) => `${v >= 0 ? '+' : ''}${v.toFixed(1)}%/year`}
              helperText={
                selectedMetro
                  ? `${selectedMetro.name} 10-year avg: ${(selectedMetro.appreciation10Year * 100).toFixed(1)}%`
                  : 'National average: 4%'
              }
            />

            <Slider
              label="Investment Return (if renting)"
              value={investmentReturnRate}
              min={3}
              max={12}
              step={0.1}
              onValueChange={setInvestmentReturnRate}
              formatValue={(v) => `${v.toFixed(1)}%/year`}
              helperText="Stock market historical avg: 7% real return"
            />
          </div>

          {/* Summary */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <h4 className="font-semibold text-gray-900 mb-2">Your Scenario:</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Living in the home for <strong>{yearsInHome} years</strong></li>
              <li>• Mortgage rate: <strong>{mortgageRate.toFixed(1)}%</strong></li>
              <li>• Home appreciation: <strong>{homeAppreciationRate >= 0 ? '+' : ''}{homeAppreciationRate.toFixed(1)}%/year</strong></li>
              <li>• Investment return: <strong>{investmentReturnRate.toFixed(1)}%/year</strong></li>
            </ul>
          </div>

          {/* Navigation */}
          <div className="flex justify-between pt-4">
            <Button variant="outline" onClick={prevStep}>
              ← Back
            </Button>
            <Button onClick={handleNext} size="lg">
              See Results →
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
    </motion.div>
  );
}
