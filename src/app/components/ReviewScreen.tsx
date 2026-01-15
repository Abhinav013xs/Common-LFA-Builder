import { Button } from '@/app/components/ui/button';
import { AlertTriangle, CheckCircle, Download, FileText } from 'lucide-react';
import { Badge } from '@/app/components/ui/badge';

interface PracticeChange {
  current: string;
  expected: string;
  observation: string;
}

interface ReviewScreenProps {
  theme: string;
  systemLevel: string;
  problemType: string;
  problemDescription: string;
  outcomeType: string;
  successDefinition: string;
  indicators: string[];
  interventionType: string;
  selectedStakeholders: string[];
  practiceChanges: Record<string, PracticeChange>;
}

const themeLabels: Record<string, string> = {
  fln: 'Foundational Literacy and Numeracy',
  career: 'Career Readiness',
  stem: 'STEM Education',
  inclusion: 'Inclusive Education',
  assessment: 'Assessment & Evaluation',
};

const stakeholderLabels: Record<string, string> = {
  teachers: 'Teachers',
  leaders: 'School Leaders',
  crp: 'CRP/BRP',
  district: 'District Officials',
};

export function ReviewScreen({
  theme,
  systemLevel,
  problemType,
  problemDescription,
  outcomeType,
  successDefinition,
  indicators,
  interventionType,
  selectedStakeholders,
  practiceChanges,
}: ReviewScreenProps) {
  // Calculate design clarity
  const calculateClarity = () => {
    let score = 0;
    if (problemDescription.length > 50) score += 20;
    if (successDefinition.length > 50) score += 20;
    if (indicators.length >= 2) score += 20;
    if (selectedStakeholders.length >= 2) score += 20;
    
    const completePracticeChanges = selectedStakeholders.filter(
      (s) => practiceChanges[s]?.current && practiceChanges[s]?.expected && practiceChanges[s]?.observation
    ).length;
    if (completePracticeChanges === selectedStakeholders.length && selectedStakeholders.length > 0) {
      score += 20;
    }

    return score;
  };

  const clarityScore = calculateClarity();
  const clarityLevel = clarityScore >= 80 ? 'High' : clarityScore >= 50 ? 'Medium' : 'Low';
  const clarityColor = clarityScore >= 80 ? 'text-teal-600' : clarityScore >= 50 ? 'text-yellow-600' : 'text-orange-600';
  const clarityBg = clarityScore >= 80 ? 'bg-teal-50 border-teal-200' : clarityScore >= 50 ? 'bg-yellow-50 border-yellow-200' : 'bg-orange-50 border-orange-200';

  const warnings = [];
  if (problemDescription.length < 30) {
    warnings.push('Problem description could be more detailed');
  }
  if (indicators.length < 2) {
    warnings.push('Consider adding multiple indicators for robust measurement');
  }
  if (selectedStakeholders.length === 0) {
    warnings.push('No stakeholders selected');
  }

  const handleExport = () => {
    alert('In a real application, this would generate and download a PDF of your Logical Framework.');
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl mb-2 text-gray-900">Review & Export Your Logical Framework</h2>
        <p className="text-gray-600">Review your complete program design before exporting</p>
      </div>

      {/* Design Clarity Meter */}
      <div className={`p-6 rounded-lg border ${clarityBg}`}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <CheckCircle className={`w-6 h-6 ${clarityColor}`} />
            <div>
              <h3 className="text-lg text-gray-900">Design Clarity</h3>
              <p className="text-sm text-gray-600">Based on completeness and detail</p>
            </div>
          </div>
          <div className="text-right">
            <div className={`text-3xl ${clarityColor}`}>{clarityLevel}</div>
            <div className="text-sm text-gray-500">{clarityScore}%</div>
          </div>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className={`h-3 rounded-full transition-all ${
              clarityScore >= 80 ? 'bg-teal-500' : clarityScore >= 50 ? 'bg-yellow-500' : 'bg-orange-500'
            }`}
            style={{ width: `${clarityScore}%` }}
          />
        </div>
      </div>

      {/* Warnings */}
      {warnings.length > 0 && (
        <div className="bg-yellow-50 p-5 rounded-lg border border-yellow-200">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h4 className="text-sm text-yellow-900 mb-2">
                <strong>Logic Alignment Warnings:</strong>
              </h4>
              <ul className="space-y-1 text-sm text-yellow-800">
                {warnings.map((warning, index) => (
                  <li key={index}>• {warning}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Summary Sections */}
      <div className="space-y-4">
        {/* Context */}
        <div className="bg-white p-5 rounded-lg border border-gray-200">
          <h3 className="text-sm text-gray-500 mb-2">CONTEXT</h3>
          <div className="flex gap-2 mb-3">
            <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
              {themeLabels[theme]}
            </Badge>
            <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
              {systemLevel.charAt(0).toUpperCase() + systemLevel.slice(1)} Level
            </Badge>
          </div>
        </div>

        {/* Problem */}
        <div className="bg-white p-5 rounded-lg border border-gray-200">
          <h3 className="text-sm text-gray-500 mb-2">CORE PROBLEM</h3>
          <p className="text-gray-900 mb-2">{problemDescription || 'Not defined'}</p>
          <p className="text-sm text-gray-600">Type: {problemType || 'Not selected'}</p>
        </div>

        {/* Student Outcomes */}
        <div className="bg-white p-5 rounded-lg border border-gray-200">
          <h3 className="text-sm text-gray-500 mb-2">STUDENT OUTCOMES</h3>
          <p className="text-gray-900 mb-3">{successDefinition || 'Not defined'}</p>
          {indicators.length > 0 && (
            <div>
              <p className="text-sm text-gray-600 mb-2">Measured by:</p>
              <div className="flex flex-wrap gap-2">
                {indicators.map((indicator) => (
                  <Badge key={indicator} variant="secondary" className="bg-teal-50 text-teal-700">
                    {indicator}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Intervention */}
        <div className="bg-white p-5 rounded-lg border border-gray-200">
          <h3 className="text-sm text-gray-500 mb-2">INTERVENTION</h3>
          <p className="text-gray-900 mb-3">{interventionType ? interventionType.replace('-', ' ').toUpperCase() : 'Not defined'}</p>
          {selectedStakeholders.length > 0 && (
            <div>
              <p className="text-sm text-gray-600 mb-2">Stakeholders:</p>
              <div className="flex flex-wrap gap-2">
                {selectedStakeholders.map((s) => (
                  <Badge key={s} variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                    {stakeholderLabels[s]}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Practice Changes */}
        <div className="bg-white p-5 rounded-lg border border-gray-200">
          <h3 className="text-sm text-gray-500 mb-3">PRACTICE CHANGES</h3>
          {selectedStakeholders.length > 0 ? (
            <div className="space-y-4">
              {selectedStakeholders.map((stakeholder) => {
                const change = practiceChanges[stakeholder];
                if (!change || !change.current) return null;
                
                return (
                  <div key={stakeholder} className="pb-4 border-b border-gray-100 last:border-0">
                    <p className="text-sm text-blue-600 mb-2">{stakeholderLabels[stakeholder]}</p>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <p className="text-gray-500 text-xs mb-1">Current:</p>
                        <p className="text-gray-700">{change.current}</p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-xs mb-1">New Practice:</p>
                        <p className="text-gray-700">{change.expected}</p>
                      </div>
                    </div>
                    {change.observation && (
                      <div className="mt-2">
                        <p className="text-gray-500 text-xs mb-1">Observation method:</p>
                        <p className="text-gray-700 text-sm">{change.observation}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-gray-500 text-sm">No practice changes defined</p>
          )}
        </div>
      </div>

      {/* Export Button */}
      <div className="flex gap-4 pt-4">
        <Button
          onClick={handleExport}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-6 text-lg"
        >
          <Download className="w-5 h-5 mr-2" />
          Export Logical Framework (PDF)
        </Button>
      </div>
    </div>
  );
}
