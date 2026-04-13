import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { useNavigate } from 'react-router-dom';

export default function ProjectMatchAudit({ isOpen, onOpenChange }: { isOpen: boolean, onOpenChange: (open: boolean) => void }) {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const navigate = useNavigate();

  const handleAnswer = (question: string, answer: string) => {
    setAnswers({ ...answers, [question]: answer });
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Determine result based on answers
      let targetService = 'contact';
      if (answers.q1 === 'Saving on Energy') targetService = 'solar-renewable-energy';
      else if (answers.q1 === 'New Construction') targetService = 'civil-construction';
      else if (answers.q1 === 'Maintenance & Repair' && answers.q2 === 'Mining/Industrial') targetService = 'industrial-plant-maintenance';
      else if (answers.q2 === 'School/Educational') targetService = 'site-hygiene-cleaning';

      onOpenChange(false);
      setTimeout(() => {
        setStep(1);
        setAnswers({});
        navigate(`/services/${targetService}`);
      }, 300);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] p-0 overflow-hidden border-0 rounded-xl">
        <div className="bg-deep-purple p-6 text-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">60-Second Project Audit</DialogTitle>
            <DialogDescription className="text-gray-200 mt-2">
              Let's find the exact engineering solution you need for 2026.
            </DialogDescription>
          </DialogHeader>
        </div>
        
        <div className="p-6 bg-white">
          {/* Progress Bar */}
          <div className="w-full bg-gray-100 h-2 rounded-full mb-8 overflow-hidden">
            <div 
              className="bg-lime-green h-full transition-all duration-300 ease-in-out" 
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>

          {step === 1 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4">
              <h3 className="text-lg font-semibold text-industrial-black mb-4">What is your primary objective?</h3>
              <div className="space-y-3">
                {['Saving on Energy', 'New Construction', 'Maintenance & Repair'].map((option) => (
                  <button
                    key={option}
                    onClick={() => handleAnswer('q1', option)}
                    className="w-full text-left px-4 py-4 border border-gray-200 rounded-lg hover:border-power-red hover:bg-red-50 transition-colors font-medium text-gray-700"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4">
              <h3 className="text-lg font-semibold text-industrial-black mb-4">What is your sector?</h3>
              <div className="space-y-3">
                {['Mining/Industrial', 'School/Educational', 'Diplomatic/Executive'].map((option) => (
                  <button
                    key={option}
                    onClick={() => handleAnswer('q2', option)}
                    className="w-full text-left px-4 py-4 border border-gray-200 rounded-lg hover:border-power-red hover:bg-red-50 transition-colors font-medium text-gray-700"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4">
              <h3 className="text-lg font-semibold text-industrial-black mb-4">What is your timeframe?</h3>
              <div className="space-y-3">
                {['Emergency', '30-90 Days', 'Planning Phase'].map((option) => (
                  <button
                    key={option}
                    onClick={() => handleAnswer('q3', option)}
                    className="w-full text-left px-4 py-4 border border-gray-200 rounded-lg hover:border-power-red hover:bg-red-50 transition-colors font-medium text-gray-700"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
