import { useContext } from 'react';
import { DarkModeContext } from '../context/DarkModeContext';
import TagBadge from './TagBadge';
import PriorityBadge from './PriorityBadge';
import OverdueWarning from './OverdueWarning';

export default function TaskItem({ task, onToggle, onEdit, onDelete, onTagClick }) {
  const { isDarkMode } = useContext(DarkModeContext);

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const isOverdue = () => {
    if (!task.dueDate || task.completed) return false;
    return new Date(task.dueDate) < new Date();
  };

  const getDueDateColor = () => {
    if (!task.dueDate || task.completed) return '';
    
    const now = new Date();
    const dueDate = new Date(task.dueDate);
    const daysUntil = (dueDate - now) / (1000 * 60 * 60 * 24);

    if (daysUntil < 0) return 'text-red-600 dark:text-red-400';
    if (daysUntil < 1) return 'text-orange-600 dark:text-orange-400';
    if (daysUntil < 3) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-green-600 dark:text-green-400';
  };

  return (
    <div className={`card p-4 animate-slideIn ${
      isDarkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-50 hover:bg-gray-100'
    } transition`}>
      <div className="flex items-start gap-4">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task)}
          className="w-5 h-5 mt-1 cursor-pointer accent-blue-600 rounded"
        />
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-1">
            <h3 className={`font-bold text-lg break-words flex-1 ${
              task.completed 
                ? isDarkMode ? 'line-through text-gray-500' : 'line-through text-gray-400'
                : isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>
              {task.title}
            </h3>
            {task.priority && <PriorityBadge priority={task.priority} size="sm" />}
          </div>
          {task.description && (
            <p className={`mt-1 text-sm break-words ${
              isDarkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              {task.description}
            </p>
          )}

          {/* Overdue Warning */}
          <div className="mt-2">
            <OverdueWarning dueDate={task.dueDate} completed={task.completed} />
          </div>
          
          <div className="flex items-center gap-3 mt-2 flex-wrap text-xs">
            <span className={`${
              isDarkMode ? 'text-gray-500' : 'text-gray-500'
            }`}>
              📅 {new Date(task.createdAt).toLocaleDateString()}
            </span>
            {task.dueDate && (
              <span className={`font-semibold ${getDueDateColor()} flex items-center gap-1`}>
                {isOverdue() ? '⚠️' : '📌'} Due: {formatDate(task.dueDate)}
              </span>
            )}
          </div>

          {/* Tags */}
          <TagBadge tags={task.tags} onTagClick={onTagClick} />
        </div>
      </div>

      <div className="flex gap-2 mt-4">
        <button
          onClick={() => onEdit(task)}
          className="flex-1 btn-primary text-sm"
        >
          ✏️ Edit
        </button>
        <button
          onClick={() => onDelete(task._id)}
          className="flex-1 btn-danger text-sm"
        >
          🗑️ Delete
        </button>
      </div>
    </div>
  );
}
