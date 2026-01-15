import { useState } from 'react';
import { Header } from '@/app/components/Header';
import { Sidebar } from '@/app/components/Sidebar';
import { WelcomeScreen } from '@/app/components/WelcomeScreen';
import { DefineProblemScreen } from '@/app/components/DefineProblemScreen';
import { StudentOutcomesScreen } from '@/app/components/StudentOutcomesScreen';
import { InterventionScreen } from '@/app/components/InterventionScreen';
import { PracticeChangeScreen } from '@/app/components/PracticeChangeScreen';
import { ReviewScreen } from '@/app/components/ReviewScreen';
import { Button } from '@/app/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PracticeChange {
  current: string;
  expected: string;
  observation: string;
}

export default function App() {
  const [currentStep, setCurrentStep] = useState(0);
  const totalSteps = 6;

  // Welcome screen state
  const [theme, setTheme] = useState('');
  const [systemLevel, setSystemLevel] = useState('');

  // Problem definition state
  const [problemType, setProblemType] = useState('');
  const [problemLevel, setProblemLevel] = useState('');
  const [problemDescription, setProblemDescription] = useState('');

  // Student outcomes state
  const [outcomeType, setOutcomeType] = useState('');
  const [successDefinition, setSuccessDefinition] = useState('');
  const [indicators, setIndicators] = useState<string[]>([]);

  // Intervention state
  const [interventionType, setInterventionType] = useState('');
  const [selectedStakeholders, setSelectedStakeholders] = useState<string[]>([]);

  // Practice changes state
  const [practiceChanges, setPracticeChanges] = useState<Record<string, PracticeChange>>({});

  // Track completed steps
  const [completedSteps, setCompletedSteps] = useState<boolean[]>(Array(totalSteps).fill(false));

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      // Mark current step as completed
      const newCompletedSteps = [...completedSteps];
      newCompletedSteps[currentStep] = true;
      setCompletedSteps(newCompletedSteps);
      
      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleIndicatorToggle = (indicator: string) => {
    setIndicators((prev) =>
      prev.includes(indicator)
        ? prev.filter((i) => i !== indicator)
        : [...prev, indicator]
    );
  };

  const handleStakeholderToggle = (stakeholder: string) => {
    setSelectedStakeholders((prev) =>
      prev.includes(stakeholder)
        ? prev.filter((s) => s !== stakeholder)
        : [...prev, stakeholder]
    );
  };

  const handlePracticeChangeUpdate = (
    stakeholder: string,
    field: keyof PracticeChange,
    value: string
  ) => {
    setPracticeChanges((prev) => ({
      ...prev,
      [stakeholder]: {
        current: prev[stakeholder]?.current || '',
        expected: prev[stakeholder]?.expected || '',
        observation: prev[stakeholder]?.observation || '',
        [field]: value,
      },
    }));
  };

  // Validation for each step
  const canProceed = () => {
    switch (currentStep) {
      case 0:
        return theme && systemLevel;
      case 1:
        return problemType && problemLevel && problemDescription.trim().length > 0;
      case 2:
        return outcomeType && successDefinition.trim().length > 0 && indicators.length > 0;
      case 3:
        return interventionType && selectedStakeholders.length > 0;
      case 4:
        // Check if all selected stakeholders have complete practice changes
        return selectedStakeholders.every(
          (s) =>
            practiceChanges[s]?.current &&
            practiceChanges[s]?.expected &&
            practiceChanges[s]?.observation
        );
      case 5:
        return true;
      default:
        return false;
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <WelcomeScreen
            theme={theme}
            systemLevel={systemLevel}
            onThemeChange={setTheme}
            onSystemLevelChange={setSystemLevel}
            onNext={handleNext}
          />
        );
      case 1:
        return (
          <DefineProblemScreen
            problemType={problemType}
            problemLevel={problemLevel}
            problemDescription={problemDescription}
            onProblemTypeChange={setProblemType}
            onProblemLevelChange={setProblemLevel}
            onProblemDescriptionChange={setProblemDescription}
          />
        );
      case 2:
        return (
          <StudentOutcomesScreen
            outcomeType={outcomeType}
            successDefinition={successDefinition}
            indicators={indicators}
            onOutcomeTypeChange={setOutcomeType}
            onSuccessDefinitionChange={setSuccessDefinition}
            onIndicatorToggle={handleIndicatorToggle}
          />
        );
      case 3:
        return (
          <InterventionScreen
            interventionType={interventionType}
            selectedStakeholders={selectedStakeholders}
            onInterventionTypeChange={setInterventionType}
            onStakeholderToggle={handleStakeholderToggle}
          />
        );
      case 4:
        return (
          <PracticeChangeScreen
            selectedStakeholders={selectedStakeholders}
            practiceChanges={practiceChanges}
            onPracticeChangeUpdate={handlePracticeChangeUpdate}
          />
        );
      case 5:
        return (
          <ReviewScreen
            theme={theme}
            systemLevel={systemLevel}
            problemType={problemType}
            problemDescription={problemDescription}
            outcomeType={outcomeType}
            successDefinition={successDefinition}
            indicators={indicators}
            interventionType={interventionType}
            selectedStakeholders={selectedStakeholders}
            practiceChanges={practiceChanges}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <Header currentStep={currentStep} totalSteps={totalSteps} />
      
      <div className="flex flex-1 overflow-hidden">
        {currentStep > 0 && (
          <Sidebar
            currentStep={currentStep}
            theme={theme}
            systemLevel={systemLevel}
            completedSteps={completedSteps}
          />
        )}
        
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-5xl mx-auto p-8">
            {renderStep()}
          </div>

          {/* Bottom Navigation */}
          {currentStep > 0 && (
            <div className="sticky bottom-0 bg-white border-t border-gray-200 px-8 py-4 shadow-lg">
              <div className="max-w-5xl mx-auto flex justify-between">
                <Button
                  onClick={handleBack}
                  variant="outline"
                  className="px-6 py-5 border-gray-300"
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
                
                {currentStep < totalSteps - 1 && (
                  <Button
                    onClick={handleNext}
                    disabled={!canProceed()}
                    className="px-6 py-5 bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                )}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}