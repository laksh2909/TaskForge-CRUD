import { useContext } from 'react';
import { DarkModeContext } from '../context/DarkModeContext';

export default function StatCard({ icon, title, value, subtitle, color = 'blue' }) {
  const { isDarkMode } = useContext(DarkModeContext);

  const colorClasses = {
    blue: isDarkMode ? 'from-blue-900 to-blue-700' : 'from-blue-100 to-blue-50',
    green: isDarkMode ? 'from-green-900 to-green-700' : 'from-green-100 to-green-50',
    red: isDarkMode ? 'from-red-900 to-red-700' : 'from-red-100 to-red-50',
    purple: isDarkMode ? 'from-purple-900 to-purple-700' : 'from-purple-100 to-purple-50',
  };

  return (
    <div className={`bg-gradient-to-br ${colorClasses[color]} rounded-lg p-6 card animate-slideIn`}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className={`text-sm font-semibold ${isDarkMode ? 'text-white opacity-80' : 'text-gray-700'} mb-2`}>
            {title}
          </p>
          <h3 className={`text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            {value}
          </h3>
          {subtitle && (
            <p className={`text-xs mt-1 ${isDarkMode ? 'text-white opacity-70' : 'text-gray-600'}`}>
              {subtitle}
            </p>
          )}
        </div>
        <div className="text-4xl opacity-30">{icon}</div>
      </div>
    </div>
  );
}
