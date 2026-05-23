import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { DarkModeContext } from '../context/DarkModeContext';
import { AuthContext } from '../context/AuthContext';
import StatCard from './StatCard';
import CompletionChart from './CompletionChart';
import UpcomingTasks from './UpcomingTasks';
import { API_BASE } from '../config/api';

export default function Dashboard({ tasks }) {
  const { isDarkMode } = useContext(DarkModeContext);
  const { getAuthHeader } = useContext(AuthContext);
  const [analytics, setAnalytics] = useState({
    totalTasks: 0,
    completedTasks: 0,
    pendingTasks: 0,
    completionPercentage: 0,
    thisWeekTasks: 0,
    upcomingTasks: []
  });

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const response = await axios.get(`${API_BASE}/tasks/analytics/stats`, {
          headers: getAuthHeader()
        });
        setAnalytics(response.data);
      } catch (error) {
        console.error('Error fetching analytics:', error);
      }
    };

    fetchAnalytics();
  }, [tasks]);

  // Get upcoming tasks from the current tasks list
  const upcomingTasks = tasks
    .filter(t => t.dueDate && !t.completed)
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
    .slice(0, 5);

  return (
    <div className={`rounded-2xl shadow-2xl p-8 mb-8 animate-fadeIn ${
      isDarkMode ? 'bg-gray-800' : 'bg-white'
    }`}>
      <h2 className={`text-2xl font-bold mb-8 flex items-center gap-2 ${
        isDarkMode ? 'text-white' : 'text-gray-900'
      }`}>
        📊 Dashboard & Analytics
      </h2>

      {/* Statistics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          icon="📋"
          title="Total Tasks"
          value={analytics.totalTasks}
          color="blue"
        />
        <StatCard
          icon="✅"
          title="Completed"
          value={analytics.completedTasks}
          subtitle={`${analytics.completionPercentage}% done`}
          color="green"
        />
        <StatCard
          icon="⏳"
          title="Pending"
          value={analytics.pendingTasks}
          color="red"
        />
        <StatCard
          icon="🎯"
          title="This Week"
          value={analytics.thisWeekTasks}
          color="purple"
        />
      </div>

      {/* Charts and Upcoming Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {analytics.totalTasks > 0 && (
          <CompletionChart
            completed={analytics.completedTasks}
            pending={analytics.pendingTasks}
          />
        )}
        <UpcomingTasks tasks={upcomingTasks} />
      </div>
    </div>
  );
}
