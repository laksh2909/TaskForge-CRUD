import { useContext } from 'react';
import { DarkModeContext } from '../context/DarkModeContext';

const COLORS = [
  'bg-blue-200 dark:bg-blue-900 text-blue-800 dark:text-blue-200',
  'bg-green-200 dark:bg-green-900 text-green-800 dark:text-green-200',
  'bg-red-200 dark:bg-red-900 text-red-800 dark:text-red-200',
  'bg-purple-200 dark:bg-purple-900 text-purple-800 dark:text-purple-200',
  'bg-yellow-200 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200',
  'bg-pink-200 dark:bg-pink-900 text-pink-800 dark:text-pink-200',
  'bg-indigo-200 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200',
  'bg-cyan-200 dark:bg-cyan-900 text-cyan-800 dark:text-cyan-200',
];

export default function TagFilter({ tags, selectedTag, onTagSelect, counts }) {
  const { isDarkMode } = useContext(DarkModeContext);

  if (tags.length === 0) {
    return null;
  }

  return (
    <div className={`${isDarkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg p-4 mb-6 animate-slideIn`}>
      <h3 className={`text-sm font-bold mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
        🏷️ Filter by Tags
      </h3>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onTagSelect(null)}
          className={`px-3 py-1 rounded-full text-sm font-semibold transition ${
            selectedTag === null
              ? 'bg-blue-600 text-white'
              : isDarkMode
              ? 'bg-gray-600 text-white hover:bg-gray-500'
              : 'bg-white text-gray-900 hover:bg-gray-200'
          }`}
        >
          All Tasks
        </button>

        {tags.map((tag, index) => {
          const count = counts?.[tag] || 0;
          const isSelected = selectedTag === tag;
          
          return (
            <button
              key={index}
              onClick={() => onTagSelect(isSelected ? null : tag)}
              className={`px-3 py-1 rounded-full text-sm font-semibold transition ${
                isSelected
                  ? 'ring-2 ring-offset-2 ring-blue-600 ' + COLORS[index % COLORS.length]
                  : COLORS[index % COLORS.length]
              }`}
              title={`${count} task(s)`}
            >
              #{tag}
              <span className="ml-1 text-xs opacity-75">({count})</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
