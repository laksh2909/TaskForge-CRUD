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

export default function TagBadge({ tags, onTagClick }) {
  const { isDarkMode } = useContext(DarkModeContext);

  if (!tags || tags.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap gap-2 mt-2">
      {tags.map((tag, index) => (
        <button
          key={index}
          onClick={() => onTagClick && onTagClick(tag)}
          className={`px-2 py-1 rounded-full text-xs font-semibold transition hover:opacity-80 cursor-pointer ${
            COLORS[index % COLORS.length]
          }`}
          title={`Filter by ${tag}`}
        >
          #{tag}
        </button>
      ))}
    </div>
  );
}
