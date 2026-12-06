import {
  ArrowLeftRight,
  Calculator,
  Car,
  Clock,
  Receipt,
  Timer,
} from 'lucide-react';

export type ToolAccent = 'blue' | 'teal' | 'amber';

export function getToolAccent(path: string): ToolAccent {
  switch (path) {
    case '/time-card-calculator':
    case '/paycheck-calculator':
      return 'blue';
    case '/overtime-pay-calculator':
    case '/hours-to-decimal-converter':
      return 'teal';
    case '/salary-to-hourly-calculator':
    case '/mileage-calculator':
      return 'amber';
    default:
      return 'blue';
  }
}

export function getAccentCardClass(accent: ToolAccent): string {
  switch (accent) {
    case 'teal':
      return 'ph-accent-teal';
    case 'amber':
      return 'ph-accent-amber';
    default:
      return 'ph-accent-blue';
  }
}

interface ToolIconProps {
  path: string;
  size?: 'sm' | 'md' | 'lg';
}

export function ToolIcon({ path, size = 'md' }: ToolIconProps) {
  const accent = getToolAccent(path);

  const boxClass =
    size === 'lg'
      ? 'w-12 h-12 rounded-xl'
      : size === 'sm'
      ? 'w-9 h-9 rounded-lg'
      : 'w-11 h-11 rounded-xl';
  const iconClass =
    size === 'lg' ? 'w-6 h-6' : size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';

  const gradientClass =
    accent === 'teal'
      ? 'bg-gradient-to-br from-[#00D4A1] to-[#009978] text-[#041A15] border-t border-white/40 shadow-[0_10px_24px_-4px_rgba(0,212,161,0.55)]'
      : accent === 'amber'
      ? 'bg-gradient-to-br from-[#F99C00] to-[#D97706] text-[#1A1002] border-t border-white/40 shadow-[0_10px_24px_-4px_rgba(249,156,0,0.52)]'
      : 'bg-gradient-to-br from-[#3080FF] to-[#1A5CD8] text-white border-t border-white/35 shadow-[0_10px_24px_-4px_rgba(48,128,255,0.58)]';

  const renderIcon = () => {
    switch (path) {
      case '/time-card-calculator':
        return <Clock className={iconClass} aria-hidden="true" />;
      case '/overtime-pay-calculator':
        return <Timer className={iconClass} aria-hidden="true" />;
      case '/salary-to-hourly-calculator':
        return <ArrowLeftRight className={iconClass} aria-hidden="true" />;
      case '/paycheck-calculator':
        return <Receipt className={iconClass} aria-hidden="true" />;
      case '/hours-to-decimal-converter':
        return <Calculator className={iconClass} aria-hidden="true" />;
      case '/mileage-calculator':
        return <Car className={iconClass} aria-hidden="true" />;
      default:
        return <Calculator className={iconClass} aria-hidden="true" />;
    }
  };

  return (
    <div
      className={`${boxClass} ${gradientClass} inline-flex items-center justify-center shrink-0 transition-transform duration-250 group-hover:scale-105`}
    >
      {renderIcon()}
    </div>
  );
}
