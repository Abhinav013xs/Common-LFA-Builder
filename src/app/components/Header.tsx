import { FileText } from 'lucide-react';

interface HeaderProps {
  currentStep: number;
  totalSteps: number;
}

const stepNames = [
  'Welcome',
  'Define Problem',
  'Student Outcomes',
  'Intervention',
  'Practice Changes',
  'Review & Export',
];

export function Header({ currentStep, totalSteps }: HeaderProps) {
  const progress = ((currentStep + 1) / totalSteps) * 100;

  return (
    <header className="bg-blue-700 text-white shadow-lg">
      <div className="px-8 py-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <FileText className="w-7 h-7" />
            <h1 className="text-2xl">Common LFA Builder</h1>
          </div>
          <div className="text-right">
            <div className="text-sm opacity-90">
              Step {currentStep + 1} of {totalSteps}
            </div>
            <div className="text-xs opacity-75">{stepNames[currentStep]}</div>
          </div>
        </div>
        
        {/* Progress bar */}
        <div className="w-full bg-blue-900 rounded-full h-2 overflow-hidden">
          <div
            className="bg-teal-400 h-2 transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </header>
  );
}
