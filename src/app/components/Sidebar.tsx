import { CheckCircle2, Circle, Settings } from 'lucide-react';
import { Badge } from '@/app/components/ui/badge';

interface SidebarProps {
  currentStep: number;
  theme: string;
  systemLevel: string;
  completedSteps: boolean[];
}

const steps = [
  { id: 1, name: 'Define Problem', key: 'problem' },
  { id: 2, name: 'Student Outcomes', key: 'outcomes' },
  { id: 3, name: 'Intervention', key: 'intervention' },
  { id: 4, name: 'Practice Changes', key: 'practice' },
  { id: 5, name: 'Review & Export', key: 'review' },
];

const themeLabels: Record<string, string> = {
  fln: 'FLN',
  career: 'Career Readiness',
  stem: 'STEM Education',
  inclusion: 'Inclusive Education',
  assessment: 'Assessment',
};

export function Sidebar({ currentStep, theme, systemLevel, completedSteps }: SidebarProps) {
  return (
    <aside className="w-80 bg-gray-50 border-r border-gray-200 p-6 overflow-y-auto">
      {/* Context Info */}
      {theme && systemLevel && (
        <div className="mb-8 p-4 bg-white rounded-lg border border-gray-200 shadow-sm">
          <div className="flex items-center gap-2 mb-3 text-gray-600">
            <Settings className="w-4 h-4" />
            <span className="text-xs uppercase tracking-wide">Your Context</span>
          </div>
          <div className="space-y-2">
            <div>
              <p className="text-xs text-gray-500 mb-1">Theme</p>
              <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
                {themeLabels[theme] || theme}
              </Badge>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">System Level</p>
              <Badge className="bg-teal-100 text-teal-700 hover:bg-teal-100">
                {systemLevel.charAt(0).toUpperCase() + systemLevel.slice(1)}
              </Badge>
            </div>
          </div>
        </div>
      )}

      {/* Steps Navigation */}
      <div>
        <h3 className="text-xs uppercase tracking-wide text-gray-500 mb-4">
          Design Steps
        </h3>
        <nav className="space-y-2">
          {steps.map((step, index) => {
            const stepIndex = index + 1; // Steps start from 1 (0 is welcome screen)
            const isActive = currentStep === stepIndex;
            const isCompleted = completedSteps[stepIndex];
            const isPast = currentStep > stepIndex;

            return (
              <div
                key={step.id}
                className={`flex items-start gap-3 p-3 rounded-lg transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md'
                    : isPast
                    ? 'bg-white text-gray-700 border border-gray-200'
                    : 'bg-white text-gray-400 border border-gray-100'
                }`}
              >
                <div className="flex-shrink-0 mt-0.5">
                  {isCompleted || isPast ? (
                    <CheckCircle2
                      className={`w-5 h-5 ${
                        isActive ? 'text-white' : 'text-teal-500'
                      }`}
                    />
                  ) : (
                    <Circle
                      className={`w-5 h-5 ${
                        isActive ? 'text-white' : 'text-gray-300'
                      }`}
                    />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div
                    className={`text-xs mb-0.5 ${
                      isActive ? 'text-blue-100' : 'text-gray-500'
                    }`}
                  >
                    Step {step.id}
                  </div>
                  <div className="text-sm leading-tight">{step.name}</div>
                </div>
              </div>
            );
          })}
        </nav>
      </div>

      {/* Helper Note */}
      <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-100">
        <p className="text-xs text-blue-900">
          <strong>Note:</strong> Complete each step in order. You can go back to review or edit previous steps.
        </p>
      </div>
    </aside>
  );
}
