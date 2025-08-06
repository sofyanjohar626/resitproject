import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  PointElement,
} from 'chart.js';
import { Bar, Line } from 'react-chartjs-2';
import ExpiredItemsSummary from './ExpiredItemsSummary';
import { initialFridgeItems } from '../../data/fridgeItems';
import './ExpiredItemsSummary.css';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  PointElement
);

const WasteTracker = ({ data = [], chartType = 'bar' }) => {
  // Default sample data if no data provided
  const defaultData = [
    { date: '2025-08-01', wastedItems: 3 },
    { date: '2025-08-02', wastedItems: 5 },
    { date: '2025-08-03', wastedItems: 2 },
    { date: '2025-08-04', wastedItems: 4 },
    { date: '2025-08-05', wastedItems: 1 },
    { date: '2025-08-06', wastedItems: 6 },
    { date: '2025-08-07', wastedItems: 3 },
  ];

  // Use provided data or default data
  const chartData = data.length > 0 ? data : defaultData;

  // Prepare data for Chart.js
  const formattedData = {
    labels: chartData.map(item => {
      const date = new Date(item.date);
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric' 
      });
    }),
    datasets: [
      {
        label: 'Wasted Items',
        data: chartData.map(item => item.wastedItems),
        backgroundColor: chartType === 'bar' 
          ? 'rgba(255, 99, 132, 0.6)' 
          : 'rgba(54, 162, 235, 0.2)',
        borderColor: chartType === 'bar' 
          ? 'rgba(255, 99, 132, 1)' 
          : 'rgba(54, 162, 235, 1)',
        borderWidth: 2,
        tension: 0.4,
        fill: chartType === 'line',
        pointBackgroundColor: 'rgba(54, 162, 235, 1)',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          font: {
            size: 14,
            family: 'Arial, sans-serif',
          },
          color: '#333',
        },
      },
      title: {
        display: true,
        text: 'Fridge Waste Tracker',
        font: {
          size: 18,
          family: 'Arial, sans-serif',
          weight: 'bold',
        },
        color: '#333',
        padding: {
          top: 10,
          bottom: 30,
        },
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: '#333',
        borderWidth: 1,
        cornerRadius: 4,
        displayColors: false,
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: 'Date',
          font: {
            size: 14,
            family: 'Arial, sans-serif',
            weight: 'bold',
          },
          color: '#666',
        },
        grid: {
          display: false,
        },
        ticks: {
          color: '#666',
          font: {
            size: 12,
            family: 'Arial, sans-serif',
          },
        },
      },
      y: {
        title: {
          display: true,
          text: 'Number of Wasted Items',
          font: {
            size: 14,
            family: 'Arial, sans-serif',
            weight: 'bold',
          },
          color: '#666',
        },
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.1)',
        },
        ticks: {
          color: '#666',
          font: {
            size: 12,
            family: 'Arial, sans-serif',
          },
          stepSize: 1,
        },
      },
    },
    interaction: {
      intersect: false,
      mode: 'index',
    },
    hover: {
      mode: 'nearest',
      intersect: true,
    },
  };

  const ChartComponent = chartType === 'bar' ? Bar : Line;

  return (
    <div className="waste-tracker-container">
      <ExpiredItemsSummary fridgeItems={initialFridgeItems} />
      <div className="waste-tracker-chart">
        <ChartComponent 
          data={formattedData} 
          options={options} 
          height={400}
        />
      </div>
    </div>
  );
};

export default WasteTracker;
