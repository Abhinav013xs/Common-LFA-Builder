import { Clock } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { Button } from '@/app/components/ui/button';

interface WelcomeScreenProps {
  theme: string;
  systemLevel: string;
  onThemeChange: (value: string) => void;
  onSystemLevelChange: (value: string) => void;
  onNext: () => void;
}

export function WelcomeScreen({ theme, systemLevel, onThemeChange, onSystemLevelChange, onNext }: WelcomeScreenProps) {
  const canProceed = theme && systemLevel;

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-200px)] max-w-2xl mx-auto px-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl mb-4 text-gray-900">Build Your Program Design</h1>
        <p className="text-lg text-gray-600">
          Use this guided tool to create a clear Logical Framework for your education program
        </p>
      </div>

      <div className="w-full space-y-6 bg-white p-8 rounded-lg shadow-sm border border-gray-200">
        <div className="space-y-3">
          <label className="block text-sm text-gray-700">
            Select Your Theme: <span className="text-red-500">*</span>
          </label>
          <Select value={theme} onValueChange={onThemeChange}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Choose a theme..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="fln">Foundational Literacy and Numeracy (FLN)</SelectItem>
              <SelectItem value="career">Career Readiness</SelectItem>
              <SelectItem value="stem">STEM Education</SelectItem>
              <SelectItem value="inclusion">Inclusive Education</SelectItem>
              <SelectItem value="assessment">Assessment & Evaluation</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-3">
          <label className="block text-sm text-gray-700">
            Select Level: <span className="text-red-500">*</span>
          </label>
          <Select value={systemLevel} onValueChange={onSystemLevelChange}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Choose system level..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="classroom">Classroom</SelectItem>
              <SelectItem value="school">School</SelectItem>
              <SelectItem value="block">Block</SelectItem>
              <SelectItem value="district">District</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="pt-6">
          <Button 
            onClick={onNext} 
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 text-lg"
            disabled={!canProceed}
          >
            Start Design Journey
          </Button>
        </div>

        <div className="flex items-center justify-center gap-2 text-gray-500 text-sm pt-4">
          <Clock className="w-4 h-4" />
          <span>Estimated Time: ~45 Minutes</span>
        </div>
      </div>
    </div>
  );
}
