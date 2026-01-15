import { Textarea } from '@/app/components/ui/textarea';
import { CheckCircle2, Circle } from 'lucide-react';

interface PracticeChange {
  current: string;
  expected: string;
  observation: string;
}

interface PracticeChangeScreenProps {
  selectedStakeholders: string[];
  practiceChanges: Record<string, PracticeChange>;
  onPracticeChangeUpdate: (stakeholder: string, field: keyof PracticeChange, value: string) => void;
}

const stakeholderLabels: Record<string, string> = {
  teachers: 'Teachers',
  leaders: 'School Leaders',
  crp: 'CRP/BRP',
  district: 'District Officials',
};

export function PracticeChangeScreen({
  selectedStakeholders,
  practiceChanges,
  onPracticeChangeUpdate,
}: PracticeChangeScreenProps) {
  const isPracticeComplete = (stakeholder: string) => {
    const change = practiceChanges[stakeholder];
    return change && change.current && change.expected && change.observation;
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl mb-2 text-gray-900">Map Practice Changes</h2>
        <p className="text-gray-600">
          For each stakeholder, define what practices will change and how you'll observe this change
        </p>
      </div>

      <div className="space-y-6">
        {selectedStakeholders.map((stakeholder) => {
          const isComplete = isPracticeComplete(stakeholder);
          const change = practiceChanges[stakeholder] || { current: '', expected: '', observation: '' };

          return (
            <div
              key={stakeholder}
              className={`bg-white p-6 rounded-lg border-2 transition-all ${
                isComplete ? 'border-teal-400 shadow-md' : 'border-gray-200'
              }`}
            >
              <div className="flex items-center gap-3 mb-5">
                {isComplete ? (
                  <CheckCircle2 className="w-6 h-6 text-teal-600" />
                ) : (
                  <Circle className="w-6 h-6 text-gray-300" />
                )}
                <h3 className="text-lg text-gray-900">{stakeholderLabels[stakeholder]}</h3>
                {isComplete && (
                  <span className="ml-auto px-3 py-1 bg-teal-100 text-teal-700 text-xs rounded-full">
                    Complete
                  </span>
                )}
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="block text-sm text-gray-700">
                    Current Practice <span className="text-red-500">*</span>
                  </label>
                  <Textarea
                    value={change.current}
                    onChange={(e) => onPracticeChangeUpdate(stakeholder, 'current', e.target.value)}
                    placeholder="E.g., Lecturing only"
                    className="min-h-[80px] resize-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm text-gray-700">
                    Expected New Practice <span className="text-red-500">*</span>
                  </label>
                  <Textarea
                    value={change.expected}
                    onChange={(e) => onPracticeChangeUpdate(stakeholder, 'expected', e.target.value)}
                    placeholder="E.g., Interactive reading sessions"
                    className="min-h-[80px] resize-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm text-gray-700">
                    How will this change be observed? <span className="text-red-500">*</span>
                  </label>
                  <Textarea
                    value={change.observation}
                    onChange={(e) => onPracticeChangeUpdate(stakeholder, 'observation', e.target.value)}
                    placeholder="E.g., Classroom observations, lesson plans"
                    className="min-h-[80px] resize-none"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {selectedStakeholders.length === 0 && (
        <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-200 text-center">
          <p className="text-yellow-800">
            No stakeholders selected. Please go back and select stakeholders in the previous step.
          </p>
        </div>
      )}
    </div>
  );
}