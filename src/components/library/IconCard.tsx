import React from 'react';
import { LucideIcon } from 'lucide-react';

interface IconCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  variant?: 'square' | 'circle';
  className?: string;
}

export const IconCard: React.FC<IconCardProps> = ({
  icon: Icon,
  title,
  description,
  variant = 'square',
  className = '',
}) => {
  return (
    <div
      className={`
        group p-6 rounded-xl backdrop-blur-sm
        bg-white/5 border border-white/10
        transition-all duration-300
        hover:bg-white/8 hover:border-blue-500/30 hover:shadow-lg hover:shadow-blue-500/10
        ${className}
      `}
    >
      <div
        className={`
          mb-4 inline-flex items-center justify-center w-14 h-14
          ${variant === 'circle' ? 'rounded-full' : 'rounded-lg'}
          bg-gradient-to-br from-blue-500/20 to-purple-500/20
          border border-white/10
          transition-transform duration-300 group-hover:scale-110
        `}
      >
        <Icon className="w-7 h-7 text-blue-400" />
      </div>

      <h4 className="text-lg font-bold text-white mb-2">{title}</h4>
      <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
    </div>
  );
};
