import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { Textarea } from '@/app/components/ui/textarea';
import { Checkbox } from '@/app/components/ui/checkbox';
import { Label } from '@/app/components/ui/label';
import { Lightbulb, TrendingUp } from 'lucide-react';

interface StudentOutcomesScreenProps {
  outcomeType: string;
  successDefinition: string;
  indicators: string[];
  onOutcomeTypeChange: (value: string) => void;
  onSuccessDefinitionChange: (value: string) => void;
  onIndicatorToggle: (indicator: string) => void;
}

export function StudentOutcomesScreen({
  outcomeType,
  successDefinition,
  indicators,
  onOutcomeTypeChange,
  onSuccessDefinitionChange,
  onIndicatorToggle,
}: StudentOutcomesScreenProps) {
  const availableIndicators = [
    { id: 'assessment', label: 'Assessment Scores' },
    { id: 'observation', label: 'Classroom Observations' },
    { id: 'studentwork', label: 'Student Work Samples' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl mb-2 text-gray-900">What change do you want to see in students?</h2>
        <p className="text-gray-600">Define the expected student outcomes from your program</p>
      </div>

      <div className="bg-gradient-to-r from-teal-50 to-green-50 p-6 rounded-lg border border-teal-200">
        <div className="flex items-start gap-3">
          <TrendingUp className="w-6 h-6 text-teal-600 flex-shrink-0 mt-1" />
          <div>
            <p className="text-gray-900 text-lg mb-1">
              <strong>If this program is successful, students will...</strong>
            </p>
            <p className="text-gray-600 text-sm">
              Think about measurable changes in student knowledge, skills, or behaviors
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-6 bg-white p-6 rounded-lg border border-gray-200">
        <div className="space-y-3">
          <label className="block text-sm text-gray-700">
            Outcome category <span className="text-red-500">*</span>
          </label>
          <Select value={outcomeType} onValueChange={onOutcomeTypeChange}>
            <SelectTrigger>
              <SelectValue placeholder="Select outcome type..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="literacy">Read at grade level with understanding</SelectItem>
              <SelectItem value="numeracy">Demonstrate grade-appropriate numeracy skills</SelectItem>
              <SelectItem value="critical">Apply critical thinking to solve problems</SelectItem>
              <SelectItem value="engagement">Show increased engagement in learning</SelectItem>
              <SelectItem value="attendance">Improve attendance and participation</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-3">
          <label className="block text-sm text-gray-700">
            Define success <span className="text-red-500">*</span>
          </label>
          <Textarea
            value={successDefinition}
            onChange={(e) => onSuccessDefinitionChange(e.target.value)}
            placeholder="E.g., Students will read at grade level with understanding, as measured by..."
            className="min-h-[100px] resize-none"
          />
        </div>

        <div className="space-y-3">
          <label className="block text-sm text-gray-700">
            How will this be measured? <span className="text-red-500">*</span>
          </label>
          <p className="text-xs text-gray-500">Select all that apply</p>
          <div className="space-y-3 pt-2">
            {availableIndicators.map((indicator) => (
              <div key={indicator.id} className="flex items-center space-x-3 p-3 rounded border border-gray-200 hover:border-teal-300 transition-colors">
                <Checkbox
                  id={indicator.id}
                  checked={indicators.includes(indicator.id)}
                  onCheckedChange={() => onIndicatorToggle(indicator.id)}
                />
                <Label htmlFor={indicator.id} className="flex-1 cursor-pointer">
                  {indicator.label}
                </Label>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <Lightbulb className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-blue-900">
            <strong>Logic hint:</strong> Ensure your indicators directly measure the outcome you've defined. The connection should be clear and logical.
          </div>
        </div>
      </div>
    </div>
  );
}
