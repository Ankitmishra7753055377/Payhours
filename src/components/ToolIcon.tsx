import {
  ArrowLeftRight,
  Calculator,
  Car,
  Clock,
  Receipt,
  Timer,
} from 'lucide-react';

interface ToolIconProps {
  path: string;
  size?: 'sm' | 'md' | 'lg';
}

export function ToolIcon({ path, size = 'md' }: ToolIconProps) {
  const boxClass =
    size === 'lg'
      ? 'w-11 h-11 rounded-lg'
      : size === 'sm'
      ? 'w-9 h-9 rounded-lg'
      : 'w-10 h-10 rounded-lg';
  const iconClass =
    size === 'lg' ? 'w-5 h-5' : size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';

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
      className={`${boxClass} inline-flex items-center justify-center bg-[#EFF6FF] text-[#1D4ED8] border border-blue-200/70 dark:bg-blue-500/12 dark:text-blue-400 dark:border-blue-400/20 shrink-0`}
    >
      {renderIcon()}
    </div>
  );
}
