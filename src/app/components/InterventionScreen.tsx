import { RadioGroup, RadioGroupItem } from '@/app/components/ui/radio-group';
import { Label } from '@/app/components/ui/label';
import { Checkbox } from '@/app/components/ui/checkbox';
import { Users, GraduationCap, Building2, MapPin } from 'lucide-react';

interface InterventionScreenProps {
  interventionType: string;
  selectedStakeholders: string[];
  onInterventionTypeChange: (value: string) => void;
  onStakeholderToggle: (stakeholder: string) => void;
}

const stakeholderOptions = [
  { id: 'teachers', label: 'Teachers', icon: GraduationCap, description: 'Classroom educators' },
  { id: 'leaders', label: 'School Leaders', icon: Building2, description: 'Principals and Head Teachers' },
  { id: 'crp', label: 'CRP/BRP', icon: MapPin, description: 'Cluster/Block Resource Persons' },
  { id: 'district', label: 'District Officials', icon: Users, description: 'District education officers' },
];

export function InterventionScreen({
  interventionType,
  selectedStakeholders,
  onInterventionTypeChange,
  onStakeholderToggle,
}: InterventionScreenProps) {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl mb-2 text-gray-900">Who will be involved in this program?</h2>
        <p className="text-gray-600">Define your intervention approach and key stakeholders</p>
      </div>

      <div className="space-y-6 bg-white p-6 rounded-lg border border-gray-200">
        <div className="space-y-4">
          <label className="block text-sm text-gray-700">
            Intervention type <span className="text-red-500">*</span>
          </label>
          <RadioGroup value={interventionType} onValueChange={onInterventionTypeChange}>
            <div className="flex items-center space-x-2 p-3 rounded border border-gray-200 hover:border-blue-300 transition-colors">
              <RadioGroupItem value="teacher-support" id="teacher-support" />
              <Label htmlFor="teacher-support" className="flex-1 cursor-pointer">
                Teacher Support & Professional Development
              </Label>
            </div>
            <div className="flex items-center space-x-2 p-3 rounded border border-gray-200 hover:border-blue-300 transition-colors">
              <RadioGroupItem value="leadership" id="leadership" />
              <Label htmlFor="leadership" className="flex-1 cursor-pointer">
                Leadership & School Management
              </Label>
            </div>
            <div className="flex items-center space-x-2 p-3 rounded border border-gray-200 hover:border-blue-300 transition-colors">
              <RadioGroupItem value="student-facing" id="student-facing" />
              <Label htmlFor="student-facing" className="flex-1 cursor-pointer">
                Direct Student Intervention
              </Label>
            </div>
            <div className="flex items-center space-x-2 p-3 rounded border border-gray-200 hover:border-blue-300 transition-colors">
              <RadioGroupItem value="systemic" id="systemic" />
              <Label htmlFor="systemic" className="flex-1 cursor-pointer">
                Systemic/Process Improvement
              </Label>
            </div>
          </RadioGroup>
        </div>
      </div>

      <div className="space-y-4">
        <label className="block text-sm text-gray-700">
          Select stakeholders <span className="text-red-500">*</span>
        </label>
        <p className="text-xs text-gray-500">Who will participate in or be affected by this intervention?</p>
        
        <div className="grid grid-cols-2 gap-4">
          {stakeholderOptions.map((stakeholder) => {
            const Icon = stakeholder.icon;
            const isSelected = selectedStakeholders.includes(stakeholder.id);
            
            return (
              <div
                key={stakeholder.id}
                className={`relative p-5 rounded-lg border-2 transition-all cursor-pointer ${
                  isSelected
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 bg-white hover:border-blue-300'
                }`}
                onClick={() => onStakeholderToggle(stakeholder.id)}
              >
                <div className="flex items-start gap-3">
                  <Checkbox
                    id={stakeholder.id}
                    checked={isSelected}
                    onCheckedChange={() => onStakeholderToggle(stakeholder.id)}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Icon className="w-5 h-5 text-blue-600" />
                      <Label htmlFor={stakeholder.id} className="cursor-pointer">
                        {stakeholder.label}
                      </Label>
                    </div>
                    <p className="text-xs text-gray-500">{stakeholder.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {selectedStakeholders.length > 0 && (
        <div className="bg-teal-50 p-5 rounded-lg border border-teal-200">
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-5 h-5 text-teal-600" />
            <span className="text-sm text-teal-900">
              <strong>Intervention Map:</strong>
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {selectedStakeholders.map((id) => {
              const stakeholder = stakeholderOptions.find((s) => s.id === id);
              return (
                <span
                  key={id}
                  className="px-3 py-1 bg-white rounded-full text-sm text-gray-700 border border-teal-300"
                >
                  {stakeholder?.label}
                </span>
              );
            })}
            <span className="px-3 py-1 bg-blue-600 text-white rounded-full text-sm">
              {interventionType ? interventionType.replace('-', ' ') : 'Intervention'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
