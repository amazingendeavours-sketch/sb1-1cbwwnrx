import React, { ReactNode } from 'react';

interface ContainerProps {
  children: ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  className?: string;
}

export const Container: React.FC<ContainerProps> = ({
  children,
  size = 'xl',
  className = '',
}) => {
  const sizeClasses = {
    sm: 'max-w-3xl',
    md: 'max-w-5xl',
    lg: 'max-w-6xl',
    xl: 'max-w-7xl',
    full: 'max-w-full',
  };

  return (
    <div className={`mx-auto px-4 sm:px-6 lg:px-8 ${sizeClasses[size]} ${className}`}>
      {children}
    </div>
  );
};

interface SectionProps {
  children: ReactNode;
  spacing?: 'sm' | 'md' | 'lg' | 'xl';
  background?: 'transparent' | 'dark' | 'darker' | 'gradient';
  className?: string;
}

export const Section: React.FC<SectionProps> = ({
  children,
  spacing = 'lg',
  background = 'transparent',
  className = '',
}) => {
  const spacingClasses = {
    sm: 'py-12',
    md: 'py-16',
    lg: 'py-24',
    xl: 'py-32',
  };

  const backgroundClasses = {
    transparent: '',
    dark: 'bg-slate-900/50',
    darker: 'bg-slate-950/80',
    gradient: 'bg-gradient-to-b from-slate-900/50 to-transparent',
  };

  return (
    <section className={`${spacingClasses[spacing]} ${backgroundClasses[background]} ${className}`}>
      {children}
    </section>
  );
};

interface TwoColumnProps {
  left: ReactNode;
  right: ReactNode;
  reverse?: boolean;
  gap?: 'sm' | 'md' | 'lg';
  verticalAlign?: 'start' | 'center' | 'end';
  className?: string;
}

export const TwoColumn: React.FC<TwoColumnProps> = ({
  left,
  right,
  reverse = false,
  gap = 'lg',
  verticalAlign = 'center',
  className = '',
}) => {
  const gapClasses = {
    sm: 'gap-8',
    md: 'gap-12',
    lg: 'gap-16',
  };

  const alignClasses = {
    start: 'items-start',
    center: 'items-center',
    end: 'items-end',
  };

  return (
    <div className={`grid grid-cols-1 lg:grid-cols-2 ${gapClasses[gap]} ${alignClasses[verticalAlign]} ${className}`}>
      <div className={reverse ? 'lg:order-2' : ''}>{left}</div>
      <div className={reverse ? 'lg:order-1' : ''}>{right}</div>
    </div>
  );
};

interface ThreeColumnProps {
  children: ReactNode;
  gap?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const ThreeColumn: React.FC<ThreeColumnProps> = ({
  children,
  gap = 'lg',
  className = '',
}) => {
  const gapClasses = {
    sm: 'gap-6',
    md: 'gap-8',
    lg: 'gap-12',
  };

  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 ${gapClasses[gap]} ${className}`}>
      {children}
    </div>
  );
};

interface HeroSectionProps {
  children: ReactNode;
  height?: 'sm' | 'md' | 'lg' | 'full';
  align?: 'left' | 'center' | 'right';
  className?: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  children,
  height = 'lg',
  align = 'center',
  className = '',
}) => {
  const heightClasses = {
    sm: 'min-h-[50vh]',
    md: 'min-h-[70vh]',
    lg: 'min-h-[85vh]',
    full: 'min-h-screen',
  };

  const alignClasses = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  };

  return (
    <div className={`relative flex flex-col justify-center ${heightClasses[height]} ${alignClasses[align]} ${className}`}>
      <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 via-purple-900/10 to-transparent pointer-events-none"></div>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

interface CenteredContentProps {
  children: ReactNode;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const CenteredContent: React.FC<CenteredContentProps> = ({
  children,
  maxWidth = 'lg',
  className = '',
}) => {
  const widthClasses = {
    sm: 'max-w-xl',
    md: 'max-w-2xl',
    lg: 'max-w-4xl',
    xl: 'max-w-6xl',
  };

  return (
    <div className={`mx-auto ${widthClasses[maxWidth]} ${className}`}>
      {children}
    </div>
  );
};
