import { useCalculatorStore } from './store/calculatorStore'
import { Step1Location } from './components/steps/Step1Location'
import { Step2Assumptions } from './components/steps/Step2Assumptions'
import { Step3Results } from './components/steps/Step3Results'
import { MapPin, Sliders, TrendingUp } from 'lucide-react'

function App() {
  const { currentStep, goToStep } = useCalculatorStore()

  // Progress indicator
  const steps = [
    { number: 1, label: 'Location', icon: MapPin },
    { number: 2, label: 'Assumptions', icon: Sliders },
    { number: 3, label: 'Results', icon: TrendingUp },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-rose-50 to-purple-100 relative">
      {/* Subtle dot pattern background */}
      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage: 'radial-gradient(circle, #f97316 1.5px, transparent 1.5px)',
          backgroundSize: '32px 32px'
        }}
      />

      {/* Sticky Compact Header */}
      <div className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold text-gray-900">
              Rent or Buy?
            </h1>

            {/* Compact Progress Indicator */}
            <div className="flex items-center gap-2">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={step.number} className="flex items-center">
                    <button
                      onClick={() => goToStep(index)}
                      className="group"
                      title={step.label}
                    >
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                          currentStep >= index
                            ? 'bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-md'
                            : 'bg-gray-300 text-gray-600 group-hover:bg-gray-400'
                        }`}
                      >
                        <Icon size={16} />
                      </div>
                    </button>
                    {index < steps.length - 1 && (
                      <div
                        className={`h-0.5 w-8 mx-2 rounded transition-all ${
                          currentStep > index ? 'bg-gradient-to-r from-orange-500 to-rose-500' : 'bg-gray-300'
                        }`}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Step Content */}
      <div className="container mx-auto px-4 pt-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          {currentStep === 0 && <Step1Location />}
          {currentStep === 1 && <Step2Assumptions />}
          {currentStep === 2 && <Step3Results />}

          {/* Footer */}
          <div className="mt-12 text-center text-sm text-gray-600">
            <p>
              Built with data from Zillow, FHFA, Freddie Mac, and the Tax Foundation
            </p>
            <p className="mt-2 text-xs text-gray-500">
              This calculator provides estimates for educational purposes. Consult financial
              professionals for personalized advice.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
