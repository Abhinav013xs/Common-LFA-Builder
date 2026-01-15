import { RadioGroup, RadioGroupItem } from '@/app/components/ui/radio-group';
import { Label } from '@/app/components/ui/label';
import { Textarea } from '@/app/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { Lightbulb } from 'lucide-react';

interface DefineProblemScreenProps {
  problemType: string;
  problemLevel: string;
  problemDescription: string;
  onProblemTypeChange: (value: string) => void;
  onProblemLevelChange: (value: string) => void;
  onProblemDescriptionChange: (value: string) => void;
}

export function DefineProblemScreen({
  problemType,
  problemLevel,
  problemDescription,
  onProblemTypeChange,
  onProblemLevelChange,
  onProblemDescriptionChange,
}: DefineProblemScreenProps) {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl mb-2 text-gray-900">What is the main issue you want to address?</h2>
        <p className="text-gray-600">Define the core problem your program will solve</p>
      </div>

      <div className="space-y-6 bg-white p-6 rounded-lg border border-gray-200">
        <div className="space-y-4">
          <label className="block text-sm text-gray-700">
            Type of problem <span className="text-red-500">*</span>
          </label>
          <RadioGroup value={problemType} onValueChange={onProblemTypeChange}>
            <div className="flex items-center space-x-2 p-3 rounded border border-gray-200 hover:border-blue-300 transition-colors">
              <RadioGroupItem value="teaching" id="teaching" />
              <Label htmlFor="teaching" className="flex-1 cursor-pointer">Teaching Practices</Label>
            </div>
            <div className="flex items-center space-x-2 p-3 rounded border border-gray-200 hover:border-blue-300 transition-colors">
              <RadioGroupItem value="learning" id="learning" />
              <Label htmlFor="learning" className="flex-1 cursor-pointer">Student Learning</Label>
            </div>
            <div className="flex items-center space-x-2 p-3 rounded border border-gray-200 hover:border-blue-300 transition-colors">
              <RadioGroupItem value="processes" id="processes" />
              <Label htmlFor="processes" className="flex-1 cursor-pointer">School Processes</Label>
            </div>
          </RadioGroup>
        </div>

        <div className="space-y-3">
          <label className="block text-sm text-gray-700">
            System level where the problem exists <span className="text-red-500">*</span>
          </label>
          <Select value={problemLevel} onValueChange={onProblemLevelChange}>
            <SelectTrigger>
              <SelectValue placeholder="Select level..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="classroom">Classroom</SelectItem>
              <SelectItem value="school">School</SelectItem>
              <SelectItem value="block">Block</SelectItem>
              <SelectItem value="district">District</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-3">
          <label className="block text-sm text-gray-700">
            Describe the problem <span className="text-red-500">*</span>
          </label>
          <Textarea
            value={problemDescription}
            onChange={(e) => onProblemDescriptionChange(e.target.value)}
            placeholder="E.g., Low reading comprehension in primary classrooms"
            className="min-h-[120px] resize-none"
          />
        </div>

        <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <Lightbulb className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-blue-900">
            <strong>Tip:</strong> Be specific and clear. Focus on one core problem that is observable and measurable.
          </div>
        </div>
      </div>
    </div>
  );
}
