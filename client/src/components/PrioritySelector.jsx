import { useContext } from 'react';
import { DarkModeContext } from '../context/DarkModeContext';

const PRIORITY_LEVELS = [
  { name: 'Low', color: 'bg-green-500', icon: '🟢', bg: 'bg-green-100 dark:bg-green-900', text: 'text-green-800 dark:text-green-200' },
  { name: 'Medium', color: 'bg-yellow-500', icon: '🟡', bg: 'bg-yellow-100 dark:bg-yellow-900', text: 'text-yellow-800 dark:text-yellow-200' },
  { name: 'High', color: 'bg-orange-500', icon: '🟠', bg: 'bg-orange-100 dark:bg-orange-900', text: 'text-orange-800 dark:text-orange-200' },
  { name: 'Urgent', color: 'bg-red-500', icon: '🔴', bg: 'bg-red-100 dark:bg-red-900', text: 'text-red-800 dark:text-red-200' },
];

export default function PrioritySelector({ priority, onPriorityChange }) {
  const { isDarkMode } = useContext(DarkModeContext);

  return (
    <div>
      <label className="block text-sm font-semibold mb-3">Priority Level</label>
      <div className="grid grid-cols-4 gap-2">
        {PRIORITY_LEVELS.map((level) => (
          <button
            key={level.name}
            type="button"
            onClick={() => onPriorityChange(level.name)}
            className={`py-2 px-3 rounded-lg font-semibold transition transform hover:scale-105 ${
              priority === level.name
                ? `${level.color} text-white ring-2 ring-offset-2 ring-offset-${isDarkMode ? 'gray-800' : 'white'}`
                : `${level.bg} ${level.text}`
            }`}
          >
            <div className="text-lg mb-1">{level.icon}</div>
            <div className="text-xs">{level.name}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
