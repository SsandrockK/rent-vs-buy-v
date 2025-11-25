/**
 * Input Components
 *
 * Text inputs, currency inputs, and number inputs with validation
 */

import { InputHTMLAttributes, forwardRef, useState } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftAddon?: string;
  rightAddon?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, leftAddon, rightAddon, className = '', ...props }, ref) => {
    const inputClasses = `
      w-full px-4 py-3
      border ${error ? 'border-red-500' : 'border-gray-300'}
      rounded-lg
      focus:ring-2 focus:ring-orange-400 focus:border-transparent
      disabled:bg-gray-100 disabled:cursor-not-allowed
      ${leftAddon ? 'pl-12' : ''}
      ${rightAddon ? 'pr-12' : ''}
      ${className}
    `;

    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {label}
          </label>
        )}
        <div className="relative">
          {leftAddon && (
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <span className="text-gray-500">{leftAddon}</span>
            </div>
          )}
          <input ref={ref} className={inputClasses} {...props} />
          {rightAddon && (
            <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
              <span className="text-gray-500">{rightAddon}</span>
            </div>
          )}
        </div>
        {error && (
          <p className="mt-1 text-sm text-red-600">{error}</p>
        )}
        {helperText && !error && (
          <p className="mt-1 text-sm text-gray-500">{helperText}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

/**
 * Currency Input - Formats as currency while typing
 */
interface CurrencyInputProps extends Omit<InputProps, 'type' | 'leftAddon'> {
  value: number | string;
  onValueChange?: (value: number) => void;
}

export function CurrencyInput({
  value,
  onValueChange,
  onChange,
  ...props
}: CurrencyInputProps) {
  const [displayValue, setDisplayValue] = useState(
    value ? Number(value).toLocaleString() : ''
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/[^0-9]/g, '');
    const numValue = rawValue === '' ? 0 : parseInt(rawValue, 10);

    setDisplayValue(numValue === 0 ? '' : numValue.toLocaleString());
    onValueChange?.(numValue);
    onChange?.(e);
  };

  return (
    <Input
      {...props}
      type="text"
      value={displayValue}
      onChange={handleChange}
      leftAddon="$"
    />
  );
}

/**
 * Percentage Input
 */
interface PercentageInputProps extends Omit<InputProps, 'type' | 'rightAddon'> {
  value: number;
  onValueChange?: (value: number) => void;
}

export function PercentageInput({
  value,
  onValueChange,
  onChange,
  ...props
}: PercentageInputProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const numValue = parseFloat(e.target.value);
    if (!isNaN(numValue)) {
      onValueChange?.(numValue);
    }
    onChange?.(e);
  };

  return (
    <Input
      {...props}
      type="number"
      step="0.1"
      value={value}
      onChange={handleChange}
      rightAddon="%"
    />
  );
}
