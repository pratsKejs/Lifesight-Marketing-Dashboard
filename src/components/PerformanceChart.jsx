/**
 * PerformanceChart Component
 * 
 * Displays marketing performance insights using Chart.js.
 * Shows a vertical bar chart of channel performance by spend.
 * 
 * The chart automatically updates when filters are applied,
 * showing only data that matches the current filter criteria.
 */

import React, { useMemo } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { useMarketing } from '../context/MarketingContext';
import '../styles/chart.css';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const PerformanceChart = React.memo(() => {
  const { filteredData } = useMarketing();

  /**
   * Calculate spend totals by channel
   * Aggregates spend for each channel and sorts by spend descending
   */
  const channelData = useMemo(() => {
    const dataMap = {};
    
    // Aggregate spend by channel
    filteredData.forEach(item => {
      if (!dataMap[item.channel]) {
        dataMap[item.channel] = 0;
      }
      dataMap[item.channel] += item.spend;
    });

    // Sort channels by spend (descending)
    const sorted = Object.entries(dataMap)
      .sort((a, b) => b[1] - a[1]);

    return {
      labels: sorted.map(([channel]) => channel),
      data: sorted.map(([, value]) => parseFloat(value.toFixed(2)))
    };
  }, [filteredData]);

  /**
   * Chart data configuration
   * Formats data for Chart.js Bar component
   */
  const chartData = useMemo(() => {
    return {
      labels: channelData.labels,
      datasets: [
        {
          label: 'Spend ($)',
          data: channelData.data,
          backgroundColor: 'rgba(54, 162, 235, 0.8)',
          borderColor: 'rgba(54, 162, 235, 1)',
          borderWidth: 2,
          borderRadius: 4,
          borderSkipped: false,
        }
      ]
    };
  }, [channelData]);

  /**
   * Chart options configuration
   * Defines chart appearance, tooltips, and axis labels
   */
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top',
        labels: {
          font: {
            size: 14,
            weight: 'bold'
          },
          padding: 15
        }
      },
      title: {
        display: false
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return `Spend: $${context.parsed.y.toLocaleString('en-US', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2
            })}`;
          }
        },
        padding: 12,
        titleFont: {
          size: 14,
          weight: 'bold'
        },
        bodyFont: {
          size: 13
        }
      }
    },
    scales: {
      // X-axis: Channel names
      x: {
        title: {
          display: true,
          text: 'Channel',
          font: {
            size: 14,
            weight: 'bold'
          },
          padding: { top: 0, bottom: 10 }
        },
        ticks: {
          font: {
            size: 12
          },
          maxRotation: 45,  // Rotate labels for readability
          minRotation: 45
        },
        grid: {
          display: false,
          drawBorder: true
        }
      },
      // Y-axis: Spend amounts
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Spend ($)',
          font: {
            size: 14,
            weight: 'bold'
          },
          padding: { top: 10, bottom: 0 }
        },
        ticks: {
          callback: function(value) {
            return '$' + value.toLocaleString('en-US');
          },
          font: {
            size: 12
          }
        },
        grid: {
          color: 'rgba(0, 0, 0, 0.1)',
          drawBorder: true
        }
      }
    }
  };

  return (
    <div className="chart-section">
      {/* Chart header */}
      <div className="chart-header">
        <h2 className="chart-title">Performance Insights</h2>
        <p className="chart-subtitle">Channel Performance by Spend</p>
      </div>
      
      {/* Chart container */}
      <div className="chart-wrapper">
        <Bar data={chartData} options={chartOptions} />
      </div>
    </div>
  );
});

PerformanceChart.displayName = 'PerformanceChart';

export default PerformanceChart;
