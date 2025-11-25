/**
 * Component Testing Page
 *
 * Shows all UI components in action for testing
 */

import { useState } from 'react';
import { Button, Card, CardHeader, CardContent, Input, CurrencyInput, Slider, Select } from './ui';

export function TestComponents() {
  const [sliderValue, setSliderValue] = useState(7);
  const [currencyValue, setCurrencyValue] = useState(50000);
  const [selectValue, setSelectValue] = useState('option1');

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>🧪 UI Component Testing</CardHeader>
        <CardContent className="space-y-6">
          {/* Buttons */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Buttons</h3>
            <div className="flex gap-3">
              <Button variant="primary" size="sm">Primary Small</Button>
              <Button variant="primary" size="md">Primary Medium</Button>
              <Button variant="primary" size="lg">Primary Large</Button>
            </div>
            <div className="flex gap-3 mt-3">
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button disabled>Disabled</Button>
            </div>
          </div>

          {/* Inputs */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Inputs</h3>
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Text Input"
                placeholder="Enter text..."
                helperText="This is helper text"
              />
              <Input
                label="With Error"
                placeholder="Enter text..."
                error="This field is required"
              />
              <CurrencyInput
                label="Currency Input"
                value={currencyValue}
                onValueChange={setCurrencyValue}
                helperText={`Value: $${currencyValue.toLocaleString()}`}
              />
              <Input
                label="Disabled Input"
                value="Can't edit this"
                disabled
              />
            </div>
          </div>

          {/* Slider */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Slider</h3>
            <Slider
              label="Years in Home"
              value={sliderValue}
              min={1}
              max={30}
              onValueChange={setSliderValue}
              formatValue={(v) => `${v} years`}
              helperText="Drag to adjust"
            />
          </div>

          {/* Select */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Select Dropdown</h3>
            <Select
              label="Choose an option"
              value={selectValue}
              onChange={(e) => setSelectValue(e.target.value)}
              helperText="Select from the dropdown"
            >
              <option value="option1">Option 1</option>
              <option value="option2">Option 2</option>
              <option value="option3">Option 3</option>
            </Select>
          </div>

          {/* Cards Demo */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Card Variations</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-blue-50 rounded-lg p-4">
                <p className="text-sm text-gray-600">Small Card</p>
                <p className="text-2xl font-bold text-blue-900">$1,234</p>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <p className="text-sm text-gray-600">Medium Card</p>
                <p className="text-2xl font-bold text-green-900">$5,678</p>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <p className="text-sm text-gray-600">Large Card</p>
                <p className="text-2xl font-bold text-purple-900">$9,012</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
