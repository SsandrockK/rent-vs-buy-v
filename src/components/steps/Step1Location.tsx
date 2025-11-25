/**
 * Step 1: Location & Financial Basics
 *
 * User selects metro area and enters basic financial info
 */

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button, Card, CardHeader, CardContent, Select, CurrencyInput } from '../ui';
import { METRO_AREAS_WITH_RATIOS } from '../../data/metroAreas';
import { useCalculatorStore } from '../../store/calculatorStore';

export function Step1Location() {
  const { inputs, setInput, setInputs, nextStep } = useCalculatorStore();

  const [metroId, setMetroId] = useState(inputs.metroId || METRO_AREAS_WITH_RATIOS[0].id);
  const [currentRent, setCurrentRent] = useState(inputs.currentRent || 0);
  const [annualIncome, setAnnualIncome] = useState(inputs.annualIncome || 0);
  const [downPayment, setDownPayment] = useState(inputs.downPayment || 0);
  const [targetHomePrice, setTargetHomePrice] = useState(inputs.targetHomePrice || 0);

  const selectedMetro = METRO_AREAS_WITH_RATIOS.find(m => m.id === metroId);

  // Auto-populate home price and rent when metro changes
  useEffect(() => {
    if (selectedMetro && !inputs.targetHomePrice) {
      setTargetHomePrice(selectedMetro.medianHomePrice);
    }
    if (selectedMetro && !inputs.currentRent) {
      setCurrentRent(selectedMetro.medianRent);
    }
  }, [selectedMetro, inputs.targetHomePrice, inputs.currentRent]);

  const handleNext = () => {
    // Save all inputs
    setInputs({
      metroId,
      currentRent,
      annualIncome,
      downPayment,
      targetHomePrice,
      downPaymentPercent: targetHomePrice > 0 ? downPayment / targetHomePrice : 0,
    });

    nextStep();
  };

  const isValid =
    metroId &&
    currentRent > 0 &&
    annualIncome > 0 &&
    downPayment > 0 &&
    targetHomePrice > 0;

  const downPaymentPercent = targetHomePrice > 0 ? (downPayment / targetHomePrice) * 100 : 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
    >
      <Card>
      <CardHeader>Step 1: Location & Basics</CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Location */}
          <div>
            <Select
              label="Where are you looking to buy?"
              value={metroId}
              onChange={(e) => setMetroId(e.target.value)}
              helperText="This determines property taxes, insurance, and home prices"
            >
              {METRO_AREAS_WITH_RATIOS.map((metro) => (
                <option key={metro.id} value={metro.id}>
                  {metro.name}, {metro.state}
                </option>
              ))}
            </Select>

            {selectedMetro && (
              <div className="mt-3 p-4 bg-orange-50 rounded-lg border border-orange-200">
                <div className="grid grid-cols-3 gap-3 text-sm">
                  <div>
                    <p className="text-gray-600">Median Home</p>
                    <p className="font-semibold text-gray-900">
                      ${selectedMetro.medianHomePrice.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600">Median Rent</p>
                    <p className="font-semibold text-gray-900">
                      ${selectedMetro.medianRent.toLocaleString()}/mo
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600">Property Tax</p>
                    <p className="font-semibold text-gray-900">
                      {(selectedMetro.propertyTaxRate * 100).toFixed(2)}%
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Financial Inputs */}
          <div className="grid grid-cols-2 gap-4">
            <CurrencyInput
              label="Current Monthly Rent"
              value={currentRent}
              onValueChange={setCurrentRent}
              helperText="What you pay now"
              placeholder="3000"
            />

            <CurrencyInput
              label="Annual Income"
              value={annualIncome}
              onValueChange={setAnnualIncome}
              helperText="For tax calculations"
              placeholder="120000"
            />
          </div>

          <div className="border-t pt-6">
            <h3 className="font-semibold text-gray-900 mb-4">Home Purchase Details</h3>
            <div className="grid grid-cols-2 gap-4">
              <CurrencyInput
                label="Target Home Price"
                value={targetHomePrice}
                onValueChange={setTargetHomePrice}
                helperText="What you're looking to spend"
                placeholder="500000"
              />

              <CurrencyInput
                label="Down Payment Saved"
                value={downPayment}
                onValueChange={setDownPayment}
                helperText={
                  targetHomePrice > 0
                    ? `${downPaymentPercent.toFixed(1)}% down${
                        downPaymentPercent < 20 ? ' (PMI required)' : ''
                      }`
                    : 'Amount you have saved'
                }
                placeholder="75000"
              />
            </div>

            {downPaymentPercent > 0 && downPaymentPercent < 20 && (
              <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-sm text-yellow-800">
                  <strong>Note:</strong> With less than 20% down, you'll need to pay PMI (Private
                  Mortgage Insurance) until you reach 20% equity.
                </p>
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="flex justify-end pt-4">
            <Button onClick={handleNext} disabled={!isValid} size="lg">
              Continue to Assumptions →
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
    </motion.div>
  );
}
