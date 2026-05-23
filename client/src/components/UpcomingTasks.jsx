import { useContext } from 'react';
import { DarkModeContext } from '../context/DarkModeContext';

export default function UpcomingTasks({ tasks }) {
  const { isDarkMode } = useContext(DarkModeContext);

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const isOverdue = (date) => {
    return new Date(date) < new Date() && !tasks.find(t => t._id === tasks.__currentId)?.completed;
  };

  const getUrgencyColor = (date) => {
    const now = new Date();
    const taskDate = new Date(date);
    const daysUntil = (taskDate - now) / (1000 * 60 * 60 * 24);

    if (daysUntil < 0) return 'red';
    if (daysUntil < 1) return 'orange';
    if (daysUntil < 3) return 'yellow';
    return 'green';
  };

  if (tasks.length === 0) {
    return (
      <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg p-6 card animate-slideIn`}>
        <h3 className={`text-lg font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
          📅 Upcoming Tasks
        </h3>
        <p className={`text-center py-8 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
          No upcoming tasks
        </p>
      </div>
    );
  }

  const urgencyColors = {
    red: { bg: 'bg-red-100 dark:bg-red-900', text: 'text-red-800 dark:text-red-200' },
    orange: { bg: 'bg-orange-100 dark:bg-orange-900', text: 'text-orange-800 dark:text-orange-200' },
    yellow: { bg: 'bg-yellow-100 dark:bg-yellow-900', text: 'text-yellow-800 dark:text-yellow-200' },
    green: { bg: 'bg-green-100 dark:bg-green-900', text: 'text-green-800 dark:text-green-200' },
  };

  return (
    <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg p-6 card animate-slideIn`}>
      <h3 className={`text-lg font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
        📅 Upcoming Tasks (Next 7 Days)
      </h3>
      <div className="space-y-3">
        {tasks.map((task) => {
          const urgency = getUrgencyColor(task.dueDate);
          const colors = urgencyColors[urgency];
          const daysUntil = Math.ceil((new Date(task.dueDate) - new Date()) / (1000 * 60 * 60 * 24));

          return (
            <div
              key={task._id}
              className={`p-3 rounded-lg border-l-4 ${colors.bg} ${colors.text}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="font-semibold text-sm">{task.title}</p>
                  <p className="text-xs opacity-75 mt-1">{formatDate(task.dueDate)}</p>
                </div>
                <div className="text-right">
                  <span className="bg-white dark:bg-gray-700 px-2 py-1 rounded text-xs font-bold">
                    {daysUntil < 0 ? '⚠️ Overdue' : `${daysUntil}d`}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
