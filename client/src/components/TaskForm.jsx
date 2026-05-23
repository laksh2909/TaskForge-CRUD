import { useState, useEffect, useContext } from 'react';
import { DarkModeContext } from '../context/DarkModeContext';
import TagInput from './TagInput';
import PrioritySelector from './PrioritySelector';
import TaskComments from './TaskComments';

export default function TaskForm({ onSubmit, initialTask, isEditing, onCancelEdit, getConfig }) {
  const { isDarkMode } = useContext(DarkModeContext);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [tags, setTags] = useState([]);
  const [priority, setPriority] = useState('Medium');

  useEffect(() => {
    if (initialTask) {
      setTitle(initialTask.title);
      setDescription(initialTask.description);
      // Format date for input field
      if (initialTask.dueDate) {
        const date = new Date(initialTask.dueDate);
        const formattedDate = date.toISOString().split('T')[0];
        setDueDate(formattedDate);
      } else {
        setDueDate('');
      }
      setTags(initialTask.tags || []);
      setPriority(initialTask.priority || 'Medium');
    } else {
      setTitle('');
      setDescription('');
      setDueDate('');
      setTags([]);
      setPriority('Medium');
    }
  }, [initialTask]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      alert('Please enter a task title');
      return;
    }

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      dueDate: dueDate ? new Date(dueDate).toISOString() : null,
      tags: tags,
      priority: priority
    });

    setTitle('');
    setDescription('');
    setDueDate('');
    setTags([]);
    setPriority('Medium');
  };

  const handleCancel = () => {
    setTitle('');
    setDescription('');
    setDueDate('');
    setTags([]);
    setPriority('Medium');
    onCancelEdit();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-semibold mb-2">Task Title</label>
        <input
          type="text"
          placeholder="Enter task title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="input-style"
          required
        />
      </div>
      
      <div>
        <label className="block text-sm font-semibold mb-2">Description</label>
        <textarea
          placeholder="Enter task description (optional)..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className={`input-style resize-vertical min-h-[100px]`}
        ></textarea>
      </div>

      <div>
        <label className="block text-sm font-semibold mb-2">Due Date (Optional)</label>
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="input-style"
        />
      </div>

      <PrioritySelector priority={priority} onPriorityChange={setPriority} />

      <TagInput tags={tags} onTagsChange={setTags} />

      <div className="flex gap-3 pt-2">
        <button type="submit" className="btn-primary flex-1">
          {isEditing ? '✏️ Update Task' : '➕ Add Task'}
        </button>
        {isEditing && (
          <button
            type="button"
            onClick={handleCancel}
            className="btn-secondary flex-1"
          >
            ❌ Cancel
          </button>
        )}
      </div>

      {isEditing && initialTask && getConfig && (
        <TaskComments taskId={initialTask._id} getConfig={getConfig} />
      )}
    </form>
  );
}
