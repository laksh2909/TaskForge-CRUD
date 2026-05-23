import { useContext } from 'react';
import { DarkModeContext } from '../context/DarkModeContext';

export default function OverdueWarning({ dueDate, completed }) {
  const { isDarkMode } = useContext(DarkModeContext);

  if (!dueDate || completed) {
    return null;
  }

  const now = new Date();
  const due = new Date(dueDate);
  const diffTime = due - now;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays >= 0) {
    // Task is not overdue
    if (diffDays === 0) {
      return (
        <div className={`px-3 py-2 rounded-lg text-xs font-semibold ${
          isDarkMode
            ? 'bg-red-900 text-red-200'
            : 'bg-red-100 text-red-800'
        }`}>
          ⏰ Due Today!
        </div>
      );
    }
    if (diffDays === 1) {
      return (
        <div className={`px-3 py-2 rounded-lg text-xs font-semibold ${
          isDarkMode
            ? 'bg-orange-900 text-orange-200'
            : 'bg-orange-100 text-orange-800'
        }`}>
          ⚠️ Due Tomorrow!
        </div>
      );
    }
    if (diffDays <= 3) {
      return (
        <div className={`px-3 py-2 rounded-lg text-xs font-semibold ${
          isDarkMode
            ? 'bg-yellow-900 text-yellow-200'
            : 'bg-yellow-100 text-yellow-800'
        }`}>
          📅 Due in {diffDays} days
        </div>
      );
    }
    return null;
  }

  // Task is overdue
  const absDiffDays = Math.abs(diffDays);
  return (
    <div className={`px-3 py-2 rounded-lg text-xs font-bold animate-pulse ${
      isDarkMode
        ? 'bg-red-900 text-red-200'
        : 'bg-red-100 text-red-800'
    }`}>
      ❌ OVERDUE by {absDiffDays} {absDiffDays === 1 ? 'day' : 'days'}
    </div>
  );
}
