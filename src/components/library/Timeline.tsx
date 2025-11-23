import React from 'react';
import { LucideIcon } from 'lucide-react';

interface TimelineStep {
  step: number;
  title: string;
  description: string;
  icon?: LucideIcon;
}

interface TimelineProps {
  steps: TimelineStep[];
  layout?: 'vertical' | 'horizontal';
  className?: string;
}

export const Timeline: React.FC<TimelineProps> = ({
  steps,
  layout = 'vertical',
  className = '',
}) => {
  if (layout === 'horizontal') {
    return (
      <div className={`relative ${className}`}>
        <div className="hidden md:flex justify-between items-start mb-8">
          {steps.map((step, index) => (
            <div key={index} className="flex-1 relative">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl mb-4 shadow-lg shadow-blue-500/30">
                  {step.icon ? <step.icon className="w-8 h-8" /> : step.step}
                </div>
                <h4 className="text-lg font-bold text-white mb-2">{step.title}</h4>
                <p className="text-slate-400 text-sm">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="absolute top-8 left-1/2 w-full h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 -z-10"></div>
              )}
            </div>
          ))}
        </div>

        <div className="md:hidden space-y-6">
          {steps.map((step, index) => (
            <div key={index} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/30">
                  {step.icon ? <step.icon className="w-6 h-6" /> : step.step}
                </div>
                {index < steps.length - 1 && (
                  <div className="w-0.5 h-full bg-gradient-to-b from-blue-500 to-purple-500 my-2"></div>
                )}
              </div>
              <div className="flex-1 pb-6">
                <h4 className="text-lg font-bold text-white mb-2">{step.title}</h4>
                <p className="text-slate-400 text-sm">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`space-y-8 ${className}`}>
      {steps.map((step, index) => (
        <div key={index} className="flex gap-6 group">
          <div className="flex flex-col items-center">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-blue-500/30 transition-transform duration-300 group-hover:scale-110">
              {step.icon ? <step.icon className="w-7 h-7" /> : step.step}
            </div>
            {index < steps.length - 1 && (
              <div className="w-0.5 flex-1 bg-gradient-to-b from-blue-500 to-purple-500 mt-4"></div>
            )}
          </div>

          <div className="flex-1 pb-8">
            <h4 className="text-xl font-bold text-white mb-3">{step.title}</h4>
            <p className="text-slate-400 leading-relaxed">{step.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};
