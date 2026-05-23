import { useContext } from 'react';
import { DarkModeContext } from '../context/DarkModeContext';

const COLORS = [
  'from-blue-400 to-blue-600',
  'from-green-400 to-green-600',
  'from-red-400 to-red-600',
  'from-purple-400 to-purple-600',
  'from-yellow-400 to-yellow-600',
  'from-pink-400 to-pink-600',
  'from-indigo-400 to-indigo-600',
  'from-cyan-400 to-cyan-600',
];

export default function TagStatistics({ tags }) {
  const { isDarkMode } = useContext(DarkModeContext);

  if (tags.length === 0) {
    return null;
  }

  // Sort tags by total count
  const sortedTags = [...tags].sort((a, b) => b.total - a.total);

  return (
    <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg p-6 card animate-slideIn`}>
      <h3 className={`text-lg font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
        🏷️ Category Statistics
      </h3>

      <div className="space-y-4">
        {sortedTags.map((tag, index) => {
          const completionPercentage = tag.total > 0 ? Math.round((tag.completed / tag.total) * 100) : 0;

          return (
            <div key={tag.name}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex-1">
                  <h4 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    #{tag.name}
                  </h4>
                  <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {tag.completed}/{tag.total} completed
                  </p>
                </div>
                <span className={`text-sm font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  {completionPercentage}%
                </span>
              </div>

              {/* Progress Bar */}
              <div className={`w-full h-2 rounded-full overflow-hidden ${
                isDarkMode ? 'bg-gray-700' : 'bg-gray-200'
              }`}>
                <div
                  className={`h-full bg-gradient-to-r ${COLORS[index % COLORS.length]}`}
                  style={{ width: `${completionPercentage}%` }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary */}
      <div className={`mt-6 pt-6 border-t ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Total Categories
            </p>
            <p className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              {tags.length}
            </p>
          </div>
          <div>
            <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Total Tagged
            </p>
            <p className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              {tags.reduce((sum, tag) => sum + tag.total, 0)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
