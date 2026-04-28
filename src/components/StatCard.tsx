import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  color?: 'blue' | 'green' | 'yellow' | 'red' | 'purple';
  change?: string;
  changeType?: 'up' | 'down';
}

const colorMap = {
  blue: { bg: 'bg-blue-50 dark:bg-blue-900/20', icon: 'bg-blue-500', text: 'text-blue-600 dark:text-blue-400' },
  green: { bg: 'bg-green-50 dark:bg-green-900/20', icon: 'bg-green-500', text: 'text-green-600 dark:text-green-400' },
  yellow: { bg: 'bg-yellow-50 dark:bg-yellow-900/20', icon: 'bg-yellow-500', text: 'text-yellow-600 dark:text-yellow-400' },
  red: { bg: 'bg-red-50 dark:bg-red-900/20', icon: 'bg-red-500', text: 'text-red-600 dark:text-red-400' },
  purple: { bg: 'bg-purple-50 dark:bg-purple-900/20', icon: 'bg-purple-500', text: 'text-purple-600 dark:text-purple-400' },
};

export default function StatCard({ title, value, icon: Icon, color = 'blue', change, changeType }: StatCardProps) {
  const colors = colorMap[color];

  return (
    <div className={cn('card p-5 flex items-center gap-4', colors.bg)}>
      <div className={cn('w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0', colors.icon)}>
        <Icon size={22} className="text-white" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{title}</p>
        <p className="text-2xl font-bold text-gray-900 dark:text-white mt-0.5">{value}</p>
        {change && (
          <p className={cn('text-xs mt-1', changeType === 'up' ? 'text-green-600' : 'text-red-600')}>
            {changeType === 'up' ? '↑' : '↓'} {change}
          </p>
        )}
      </div>
    </div>
  );
}
