import React from 'react';
import { Quote } from 'lucide-react';

interface TestimonialCardProps {
  quote: string;
  name: string;
  role?: string;
  avatar?: string;
  company?: string;
  className?: string;
}

export const TestimonialCard: React.FC<TestimonialCardProps> = ({
  quote,
  name,
  role,
  avatar,
  company,
  className = '',
}) => {
  return (
    <div
      className={`
        relative p-8 rounded-2xl backdrop-blur-sm
        bg-white/5 border border-white/10
        transition-all duration-300
        hover:bg-white/8 hover:border-white/20 hover:shadow-xl
        ${className}
      `}
    >
      <div className="absolute top-6 right-6 text-blue-500/20">
        <Quote className="w-12 h-12" />
      </div>

      <div className="relative">
        <p className="text-slate-300 text-lg leading-relaxed mb-6 italic">
          "{quote}"
        </p>

        <div className="flex items-center gap-4">
          {avatar ? (
            <img
              src={avatar}
              alt={name}
              className="w-12 h-12 rounded-full object-cover border-2 border-blue-500/30"
            />
          ) : (
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
              {name.charAt(0)}
            </div>
          )}

          <div>
            <p className="font-bold text-white">{name}</p>
            {(role || company) && (
              <p className="text-sm text-slate-400">
                {role}{role && company ? ', ' : ''}{company}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
