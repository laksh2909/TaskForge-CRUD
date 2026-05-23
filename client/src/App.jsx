import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { Toaster, toast } from 'react-hot-toast';
import { DarkModeContext } from './context/DarkModeContext';
import { AuthContext } from './context/AuthContext';
import Dashboard from './components/Dashboard';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import ConfirmModal from './components/ConfirmModal';
import SkeletonLoading from './components/SkeletonLoading';
import TagFilter from './components/TagFilter';
import TagStatistics from './components/TagStatistics';
import SearchFilter from './components/SearchFilter';
import ProtectedRoute from './components/ProtectedRoute';
import { API_BASE } from './config/api';

export default function App() {
  const { isDarkMode, toggleDarkMode } = useContext(DarkModeContext);
  const { user, token, logout } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showDashboard, setShowDashboard] = useState(true);
  const [confirmModal, setConfirmModal] = useState({ isOpen: false, taskId: null });
  const [selectedTag, setSelectedTag] = useState(null);
  const [allTags, setAllTags] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState(null);
  const [priority, setPriority] = useState(null);
  const [sort, setSort] = useState(null);

  const getConfig = () => ({
    headers: { Authorization: `Bearer ${token}` }
  });

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();

      if (selectedTag) params.append('tag', selectedTag);
      if (search) params.append('search', search);
      if (status) params.append('status', status);
      if (priority) params.append('priority', priority);
      if (sort) params.append('sort', sort);

      const url = params.toString()
        ? `${API_BASE}/tasks?${params.toString()}`
        : `${API_BASE}/tasks`;

      const response = await axios.get(url, getConfig());
      setTasks(response.data);
    } catch (err) {
      if (err.response?.status === 401) {
        logout();
        toast.error('❌ Session expired. Please login again.');
      } else {
        toast.error('Failed to fetch tasks.');
      }
      console.error('Error fetching tasks:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchTags = async () => {
    try {
      const response = await axios.get(`${API_BASE}/tasks/tags/all`, getConfig());
      setAllTags(response.data);
    } catch (err) {
      if (err.response?.status !== 401) {
        console.error('Error fetching tags:', err);
      }
    }
  };

  useEffect(() => {
    if (token) {
      fetchTasks();
      fetchTags();
    }
  }, [token, selectedTag, search, status, priority, sort]);

  const handleCreateTask = async (taskData) => {
    try {
      const response = await axios.post(`${API_BASE}/tasks`, taskData, getConfig());
      setTasks([response.data, ...tasks]);
      fetchTags();
      toast.success('✅ Task created successfully!');
    } catch (err) {
      toast.error('❌ Failed to create task');
      console.error('Error creating task:', err);
    }
  };

  const handleUpdateTask = async (taskData) => {
    try {
      const response = await axios.put(`${API_BASE}/tasks/${editingTask._id}`, taskData, getConfig());
      setTasks(tasks.map(task => task._id === editingTask._id ? response.data : task));
      setEditingTask(null);
      fetchTags();
      toast.success('✅ Task updated successfully!');
    } catch (err) {
      toast.error('❌ Failed to update task');
      console.error('Error updating task:', err);
    }
  };

  const handleDeleteTask = async () => {
    const taskId = confirmModal.taskId;
    try {
      await axios.delete(`${API_BASE}/tasks/${taskId}`, getConfig());
      setTasks(tasks.filter(task => task._id !== taskId));
      setConfirmModal({ isOpen: false, taskId: null });
      fetchTags();
      toast.success('✅ Task deleted successfully!');
    } catch (err) {
      toast.error('❌ Failed to delete task');
      console.error('Error deleting task:', err);
    }
  };

  const handleToggleTask = async (task) => {
    try {
      const response = await axios.put(`${API_BASE}/tasks/${task._id}`, {
        ...task,
        completed: !task.completed
      }, getConfig());
      setTasks(tasks.map(t => t._id === task._id ? response.data : t));
      fetchTags();
      toast.success(response.data.completed ? '✅ Task completed!' : '⏮️ Task reopened!');
    } catch (err) {
      toast.error('Failed to update task');
      console.error('Error toggling task:', err);
    }
  };

  const handleReorderTasks = async (reorderedTasks) => {
    setTasks(reorderedTasks);

    try {
      const updatePromises = reorderedTasks.map((task, index) =>
        axios.put(
          `${API_BASE}/tasks/${task._id}`,
          { ...task, position: index },
          getConfig()
        )
      );
      await Promise.all(updatePromises);
      toast.success('📑 Tasks reordered!');
    } catch (err) {
      console.error('Error reordering tasks:', err);
      fetchTasks();
      toast.error('Failed to reorder tasks');
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    toast.loading('Editing task...');
  };

  const handleCancelEdit = () => {
    setEditingTask(null);
  };

  const openDeleteConfirm = (taskId) => {
    setConfirmModal({ isOpen: true, taskId });
  };

  const handleTagSelect = (tag) => {
    setSelectedTag(tag);
    if (tag) {
      toast.success(`🏷️ Filtering by ${tag}`);
    } else {
      toast.success('Showing all tasks');
    }
  };

  const tagCounts = {};
  allTags.forEach(tag => {
    tagCounts[tag.name] = tag.total;
  });

  return (
    <ProtectedRoute>
      <>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: isDarkMode ? '#1f2937' : '#fff',
              color: isDarkMode ? '#fff' : '#000',
              borderRadius: '8px',
            },
          }}
        />

        <div className="relative z-10 min-h-screen transition-colors duration-300 bg-transparent text-inherit">
          <div className="flex items-center justify-center min-h-screen p-4">
            <div className="w-full max-w-4xl">
              <div className={`rounded-2xl shadow-2xl p-8 mb-8 animate-fadeIn ${
                isDarkMode
                  ? 'bg-gray-800 text-white'
                  : 'bg-white text-gray-900'
              }`}>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h1 className="text-3xl font-bold tracking-tight">TaskForge</h1>
                    {user && (
                      <p className={`text-sm mt-1 ${
                        isDarkMode ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        👤 Welcome, {user.username}!
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={toggleDarkMode}
                      className={`p-2 rounded-lg transition ${
                        isDarkMode
                          ? 'bg-gray-700 hover:bg-gray-600'
                          : 'bg-gray-200 hover:bg-gray-300'
                      }`}
                      title="Toggle Dark Mode"
                    >
                      {isDarkMode ? '☀️' : '🌙'}
                    </button>
                    <button
                      onClick={() => {
                        logout();
                        toast.success('✅ Logged out successfully!');
                      }}
                      className={`px-4 py-2 rounded-lg font-semibold transition ${
                        isDarkMode
                          ? 'bg-red-600 hover:bg-red-700 text-white'
                          : 'bg-red-500 hover:bg-red-600 text-white'
                      }`}
                    >
                      🚪 Logout
                    </button>
                  </div>
                </div>

                <div className="flex gap-2 mb-6">
                  <button
                    onClick={() => setShowDashboard(true)}
                    className={`px-4 py-2 rounded-lg font-semibold transition ${
                      showDashboard
                        ? 'btn-primary'
                        : isDarkMode ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-gray-200 hover:bg-gray-300'
                    }`}
                  >
                    📊 Dashboard
                  </button>
                  <button
                    onClick={() => setShowDashboard(false)}
                    className={`px-4 py-2 rounded-lg font-semibold transition ${
                      !showDashboard
                        ? 'btn-primary'
                        : isDarkMode ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-gray-200 hover:bg-gray-300'
                    }`}
                  >
                    ✅ Tasks
                  </button>
                </div>
              </div>

              {showDashboard && !loading && (
                <Dashboard tasks={tasks} />
              )}

              {!showDashboard && (
                <>
                  <div className={`rounded-2xl shadow-2xl p-8 mb-8 animate-fadeIn ${
                    isDarkMode
                      ? 'bg-gray-800 text-white'
                      : 'bg-white text-gray-900'
                  }`}>
                    <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                      {editingTask ? '✏️ Edit Task' : '➕ Create New Task'}
                    </h2>
                    <TaskForm
                      onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
                      initialTask={editingTask}
                      isEditing={!!editingTask}
                      onCancelEdit={handleCancelEdit}
                      getConfig={getConfig}
                    />
                  </div>

                  {allTags.length > 0 && (
                    <TagStatistics tags={allTags} />
                  )}

                  <SearchFilter
                    onSearchChange={setSearch}
                    onStatusChange={setStatus}
                    onPriorityChange={setPriority}
                    onSortChange={setSort}
                    search={search}
                    status={status}
                    priority={priority}
                    sort={sort}
                  />

                  {allTags.length > 0 && (
                    <TagFilter
                      tags={allTags.map(t => t.name)}
                      selectedTag={selectedTag}
                      onTagSelect={handleTagSelect}
                      counts={tagCounts}
                    />
                  )}

                  <div className={`rounded-2xl shadow-2xl p-8 animate-fadeIn ${
                    isDarkMode
                      ? 'bg-gray-800 text-white'
                      : 'bg-white text-gray-900'
                  }`}>
                    <h2 className="text-2xl font-bold mb-6">
                      📋 Your Tasks {selectedTag && `(${selectedTag})`} {tasks.length === 0 && search ? '(No matches)' : `(${tasks.length})`}
                    </h2>
                    {loading ? (
                      <SkeletonLoading />
                    ) : (
                      <TaskList
                        tasks={tasks}
                        onToggle={handleToggleTask}
                        onEdit={handleEdit}
                        onDelete={openDeleteConfirm}
                        onTagClick={handleTagSelect}
                        onReorderTasks={handleReorderTasks}
                      />
                    )}
                  </div>
                </>
              )}
            </div>
          </div>

          <ConfirmModal
            isOpen={confirmModal.isOpen}
            title="Delete Task?"
            message="Are you sure you want to delete this task? This action cannot be undone."
            onConfirm={handleDeleteTask}
            onCancel={() => setConfirmModal({ isOpen: false, taskId: null })}
            confirmText="Delete"
            cancelText="Cancel"
            isDangerous={true}
          />
        </div>
      </>
    </ProtectedRoute>
  );
}
