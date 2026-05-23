import { useContext } from 'react';
import { DarkModeContext } from '../context/DarkModeContext';

export default function SkeletonLoading() {
  const { isDarkMode } = useContext(DarkModeContext);
  
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className={`${
            isDarkMode ? 'bg-gray-700' : 'bg-gray-200'
          } rounded-lg p-4 animate-pulse`}
        >
          <div className="flex items-start gap-3">
            <div className={`w-5 h-5 rounded ${isDarkMode ? 'bg-gray-600' : 'bg-gray-300'}`}></div>
            <div className="flex-1 space-y-2">
              <div className={`h-4 rounded w-3/4 ${isDarkMode ? 'bg-gray-600' : 'bg-gray-300'}`}></div>
              <div className={`h-3 rounded w-1/2 ${isDarkMode ? 'bg-gray-600' : 'bg-gray-300'}`}></div>
            </div>
          </div>
          <div className="flex gap-2 mt-4">
            <div className={`h-8 rounded w-16 ${isDarkMode ? 'bg-gray-600' : 'bg-gray-300'}`}></div>
            <div className={`h-8 rounded w-16 ${isDarkMode ? 'bg-gray-600' : 'bg-gray-300'}`}></div>
          </div>
        </div>
      ))}
    </div>
  );
}
