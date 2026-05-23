import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { useContext } from 'react';
import { DarkModeContext } from '../context/DarkModeContext';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function CompletionChart({ completed, pending }) {
  const { isDarkMode } = useContext(DarkModeContext);

  const data = {
    labels: ['Completed', 'Pending'],
    datasets: [
      {
        data: [completed, pending],
        backgroundColor: [
          isDarkMode ? '#10b981' : '#059669',
          isDarkMode ? '#ef4444' : '#dc2626',
        ],
        borderColor: [
          isDarkMode ? '#34d399' : '#6ee7b7',
          isDarkMode ? '#f87171' : '#fca5a5',
        ],
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: isDarkMode ? '#fff' : '#000',
          font: { size: 12, weight: 'bold' },
          padding: 15,
        },
      },
      tooltip: {
        backgroundColor: isDarkMode ? 'rgba(0,0,0,0.8)' : 'rgba(255,255,255,0.9)',
        titleColor: isDarkMode ? '#fff' : '#000',
        bodyColor: isDarkMode ? '#fff' : '#000',
        borderColor: isDarkMode ? '#444' : '#ddd',
        borderWidth: 1,
      },
    },
  };

  return (
    <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg p-6 card animate-slideIn`}>
      <h3 className={`text-lg font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
        📊 Task Completion Status
      </h3>
      <div className="flex justify-center">
        <div style={{ width: '300px', height: '300px' }}>
          <Pie data={data} options={options} />
        </div>
      </div>
    </div>
  );
}
