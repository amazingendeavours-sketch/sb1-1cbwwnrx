import React from 'react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  showAccent?: boolean;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  align = 'center',
  showAccent = true,
  className = '',
}) => {
  return (
    <div className={`mb-16 ${align === 'center' ? 'text-center' : 'text-left'} ${className}`}>
      <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 animate-fade-in-up">
        {title}
      </h2>
      {showAccent && (
        <div className={`h-1 w-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-6 ${align === 'center' ? 'mx-auto' : ''}`}></div>
      )}
      {subtitle && (
        <p className="text-lg md:text-xl text-slate-400 max-w-3xl animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          {subtitle}
        </p>
      )}
    </div>
  );
};
