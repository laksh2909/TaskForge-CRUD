import { useContext } from 'react';
import { DarkModeContext } from '../context/DarkModeContext';

const PRIORITY_COLORS = {
  Low: 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 border-green-300 dark:border-green-700',
  Medium: 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 border-yellow-300 dark:border-yellow-700',
  High: 'bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 border-orange-300 dark:border-orange-700',
  Urgent: 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 border-red-300 dark:border-red-700',
};

const PRIORITY_ICONS = {
  Low: '🟢',
  Medium: '🟡',
  High: '🟠',
  Urgent: '🔴',
};

export default function PriorityBadge({ priority = 'Medium', size = 'sm' }) {
  const { isDarkMode } = useContext(DarkModeContext);

  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-2 text-sm',
    lg: 'px-4 py-2 text-base',
  };

  return (
    <span
      className={`inline-flex items-center gap-1 font-semibold rounded-lg border ${
        sizeClasses[size]
      } ${PRIORITY_COLORS[priority]}`}
    >
      <span>{PRIORITY_ICONS[priority]}</span>
      <span>{priority}</span>
    </span>
  );
}
