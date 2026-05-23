import { useState, useContext } from 'react';
import { DarkModeContext } from '../context/DarkModeContext';

export default function SearchFilter({ 
  onSearchChange, 
  onStatusChange, 
  onPriorityChange, 
  onSortChange,
  search,
  status,
  priority,
  sort
}) {
  const { isDarkMode } = useContext(DarkModeContext);
  const [showFilters, setShowFilters] = useState(false);

  const PRIORITIES = ['Low', 'Medium', 'High', 'Urgent'];
  const SORT_OPTIONS = [
    { value: 'date-desc', label: '📅 Newest First' },
    { value: 'date-asc', label: '📅 Oldest First' },
    { value: 'dueDate-asc', label: '⏰ Due Soonest' },
    { value: 'dueDate-desc', label: '⏰ Due Latest' },
    { value: 'priority-desc', label: '🔴 Urgent First' },
    { value: 'priority-asc', label: '🟢 Low First' },
  ];

  const hasActiveFilters = search || status || priority || (sort && sort !== 'date-desc');

  return (
    <div className={`space-y-4 p-4 rounded-lg border ${
      isDarkMode 
        ? 'bg-gray-700 border-gray-600' 
        : 'bg-gray-100 border-gray-300'
    }`}>
      {/* Search Bar */}
      <div>
        <label className="block text-sm font-semibold mb-2">🔍 Search Tasks</label>
        <input
          type="text"
          placeholder="Search by title or description..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className={`w-full px-4 py-2 rounded-lg border transition ${
            isDarkMode
              ? 'bg-gray-600 border-gray-500 text-white placeholder-gray-400'
              : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
          } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
        />
      </div>

      {/* Toggle Filters Button */}
      <button
        onClick={() => setShowFilters(!showFilters)}
        className={`w-full px-4 py-2 rounded-lg font-semibold transition flex items-center justify-between ${
          hasActiveFilters
            ? isDarkMode
              ? 'bg-blue-600 hover:bg-blue-700 text-white'
              : 'bg-blue-500 hover:bg-blue-600 text-white'
            : isDarkMode
              ? 'bg-gray-600 hover:bg-gray-500 text-gray-100'
              : 'bg-gray-300 hover:bg-gray-400 text-gray-900'
        }`}
      >
        <span>⚙️ {showFilters ? 'Hide' : 'Show'} Filters</span>
        <span className={`transition-transform ${showFilters ? 'rotate-180' : ''}`}>▼</span>
      </button>

      {/* Filters Panel */}
      {showFilters && (
        <div className="space-y-4 animate-slideIn">
          {/* Status Filter */}
          <div>
            <label className="block text-sm font-semibold mb-2">📊 Status</label>
            <div className="flex gap-2">
              {[
                { value: null, label: '📋 All' },
                { value: 'pending', label: '⏳ Pending' },
                { value: 'completed', label: '✅ Completed' }
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => onStatusChange(option.value)}
                  className={`flex-1 px-3 py-2 rounded-lg font-semibold text-sm transition ${
                    status === option.value
                      ? isDarkMode
                        ? 'bg-blue-600 text-white'
                        : 'bg-blue-500 text-white'
                      : isDarkMode
                        ? 'bg-gray-600 hover:bg-gray-500 text-gray-200'
                        : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Priority Filter */}
          <div>
            <label className="block text-sm font-semibold mb-2">🎯 Priority</label>
            <div className="grid grid-cols-4 gap-2">
              <button
                onClick={() => onPriorityChange(null)}
                className={`px-3 py-2 rounded-lg font-semibold text-sm transition ${
                  priority === null
                    ? isDarkMode
                      ? 'bg-blue-600 text-white'
                      : 'bg-blue-500 text-white'
                    : isDarkMode
                      ? 'bg-gray-600 hover:bg-gray-500 text-gray-200'
                      : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                }`}
              >
                All
              </button>
              {PRIORITIES.map((p) => {
                const colors = {
                  Low: { bg: 'bg-green-600 hover:bg-green-700', icon: '🟢' },
                  Medium: { bg: 'bg-yellow-600 hover:bg-yellow-700', icon: '🟡' },
                  High: { bg: 'bg-orange-600 hover:bg-orange-700', icon: '🟠' },
                  Urgent: { bg: 'bg-red-600 hover:bg-red-700', icon: '🔴' }
                };
                return (
                  <button
                    key={p}
                    onClick={() => onPriorityChange(p)}
                    className={`px-3 py-2 rounded-lg font-semibold text-sm transition text-white ${
                      priority === p
                        ? colors[p].bg
                        : isDarkMode
                          ? 'bg-gray-600 hover:bg-gray-500'
                          : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                    }`}
                  >
                    {colors[p].icon}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sort */}
          <div>
            <label className="block text-sm font-semibold mb-2">↕️ Sort By</label>
            <select
              value={sort || 'date-desc'}
              onChange={(e) => onSortChange(e.target.value || null)}
              className={`w-full px-4 py-2 rounded-lg border font-medium transition ${
                isDarkMode
                  ? 'bg-gray-600 border-gray-500 text-white'
                  : 'bg-white border-gray-300 text-gray-900'
              } focus:ring-2 focus:ring-blue-500`}
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Clear Filters Button */}
          {hasActiveFilters && (
            <button
              onClick={() => {
                onSearchChange('');
                onStatusChange(null);
                onPriorityChange(null);
                onSortChange(null);
              }}
              className={`w-full px-4 py-2 rounded-lg font-semibold transition ${
                isDarkMode
                  ? 'bg-red-600 hover:bg-red-700 text-white'
                  : 'bg-red-500 hover:bg-red-600 text-white'
              }`}
            >
              🗑️ Clear All Filters
            </button>
          )}
        </div>
      )}

      {/* Active Filters Summary */}
      {hasActiveFilters && (
        <div className={`p-3 rounded-lg ${
          isDarkMode 
            ? 'bg-blue-900 border border-blue-700' 
            : 'bg-blue-100 border border-blue-300'
        }`}>
          <p className={`text-sm font-semibold mb-2 ${
            isDarkMode ? 'text-blue-200' : 'text-blue-800'
          }`}>
            Active Filters:
          </p>
          <div className="flex flex-wrap gap-2">
            {search && (
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                isDarkMode
                  ? 'bg-blue-800 text-blue-100'
                  : 'bg-blue-200 text-blue-800'
              }`}>
                🔍 {search}
              </span>
            )}
            {status && (
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                isDarkMode
                  ? 'bg-blue-800 text-blue-100'
                  : 'bg-blue-200 text-blue-800'
              }`}>
                📊 {status === 'completed' ? '✅ Completed' : '⏳ Pending'}
              </span>
            )}
            {priority && (
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                isDarkMode
                  ? 'bg-blue-800 text-blue-100'
                  : 'bg-blue-200 text-blue-800'
              }`}>
                🎯 {priority}
              </span>
            )}
            {sort && sort !== 'date-desc' && (
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                isDarkMode
                  ? 'bg-blue-800 text-blue-100'
                  : 'bg-blue-200 text-blue-800'
              }`}>
                ↕️ {SORT_OPTIONS.find(o => o.value === sort)?.label}
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
