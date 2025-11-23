import React, { ReactNode } from 'react';
import { LucideIcon } from 'lucide-react';

interface GlassCardProps {
  icon?: LucideIcon;
  title?: string;
  description?: string | ReactNode;
  children?: ReactNode;
  className?: string;
  hoverEffect?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  icon: Icon,
  title,
  description,
  children,
  className = '',
  hoverEffect = true,
}) => {
  return (
    <div
      className={`
        relative p-8 rounded-2xl backdrop-blur-sm
        bg-white/5 border border-white/10
        ${hoverEffect ? 'transition-all duration-300 hover:bg-white/8 hover:border-white/20 hover:shadow-2xl hover:-translate-y-1' : ''}
        ${className}
      `}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-2xl"></div>

      <div className="relative">
        {Icon && (
          <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20">
            <Icon className="w-6 h-6 text-blue-400" />
          </div>
        )}

        {title && (
          <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
        )}

        {description && typeof description === 'string' ? (
          <p className="text-slate-400 leading-relaxed">{description}</p>
        ) : (
          description
        )}

        {children}
      </div>
    </div>
  );
};
