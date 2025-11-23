import React, { ReactNode } from 'react';

interface CTABannerProps {
  title: string;
  subtitle?: string;
  primaryCTA?: {
    text: string;
    onClick: () => void;
  };
  secondaryCTA?: {
    text: string;
    onClick: () => void;
  };
  variant?: 'gradient' | 'glass' | 'solid';
  children?: ReactNode;
  className?: string;
}

export const CTABanner: React.FC<CTABannerProps> = ({
  title,
  subtitle,
  primaryCTA,
  secondaryCTA,
  variant = 'gradient',
  children,
  className = '',
}) => {
  const variantClasses = {
    gradient: 'bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-[length:200%_100%]',
    glass: 'bg-white/5 backdrop-blur-sm border border-white/10',
    solid: 'bg-slate-900',
  };

  return (
    <div
      className={`
        relative rounded-3xl p-12 md:p-16 overflow-hidden
        ${variantClasses[variant]}
        ${className}
      `}
    >
      {variant === 'gradient' && (
        <>
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20"></div>
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500/30 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-purple-500/30 rounded-full blur-3xl"></div>
        </>
      )}

      <div className="relative text-center max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
          {title}
        </h2>

        {subtitle && (
          <p className="text-lg md:text-xl text-slate-300 mb-8">
            {subtitle}
          </p>
        )}

        {children}

        {(primaryCTA || secondaryCTA) && (
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
            {primaryCTA && (
              <button
                onClick={primaryCTA.onClick}
                className="px-8 py-4 bg-white text-blue-600 rounded-xl font-semibold hover:bg-slate-100 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
              >
                {primaryCTA.text}
              </button>
            )}

            {secondaryCTA && (
              <button
                onClick={secondaryCTA.onClick}
                className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-xl font-semibold border border-white/20 hover:bg-white/20 transition-all duration-300"
              >
                {secondaryCTA.text}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
