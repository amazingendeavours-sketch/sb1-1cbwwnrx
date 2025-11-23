import React from 'react';
import { Bot, Zap, Phone, Database, Code, ShoppingCart, BarChart3, MessageSquare, LucideIcon } from 'lucide-react';

interface AnimatedIconProps {
  type: 'ai' | 'automation' | 'phone' | 'crm' | 'code' | 'ecommerce' | 'dashboard' | 'chatbot';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  animate?: boolean;
  className?: string;
}

const iconMap: Record<string, LucideIcon> = {
  ai: Bot,
  automation: Zap,
  phone: Phone,
  crm: Database,
  code: Code,
  ecommerce: ShoppingCart,
  dashboard: BarChart3,
  chatbot: MessageSquare,
};

const sizeMap = {
  sm: 'w-8 h-8',
  md: 'w-12 h-12',
  lg: 'w-16 h-16',
  xl: 'w-24 h-24',
};

export const AnimatedIcon: React.FC<AnimatedIconProps> = ({
  type,
  size = 'md',
  animate = true,
  className = '',
}) => {
  const Icon = iconMap[type];

  return (
    <div
      className={`
        relative inline-flex items-center justify-center
        ${animate ? 'animate-float' : ''}
        ${className}
      `}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl blur-xl opacity-50"></div>

      <div className="relative p-4 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl backdrop-blur-sm border border-white/10">
        <Icon className={`${sizeMap[size]} text-blue-400`} />
      </div>
    </div>
  );
};

interface TechIconProps {
  icon: LucideIcon;
  label: string;
  size?: 'sm' | 'md' | 'lg';
  animate?: boolean;
  className?: string;
}

export const TechIcon: React.FC<TechIconProps> = ({
  icon: Icon,
  label,
  size = 'md',
  animate = true,
  className = '',
}) => {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  return (
    <div
      className={`
        group flex flex-col items-center gap-2
        ${animate ? 'transition-transform duration-300 hover:scale-110' : ''}
        ${className}
      `}
    >
      <div className="p-3 bg-white/5 rounded-xl border border-white/10 group-hover:bg-white/10 group-hover:border-blue-500/30 transition-all duration-300">
        <Icon className={`${sizeClasses[size]} text-blue-400`} />
      </div>
      <span className="text-xs text-slate-400">{label}</span>
    </div>
  );
};
