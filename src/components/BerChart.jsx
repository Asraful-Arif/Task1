import React from 'react';
import ReactApexChart from 'react-apexcharts';
import { useSelector } from 'react-redux';

const BerChart = () => {
  const theme = useSelector((state) => state.theme.mode);
  const isDark = theme === 'dark';

  const chartData = {
    series: [
      {
        name: 'Revenue',
        data: [30, 40, 45, 50, 49, 60, 70, 91, 95, 75, 80, 85]
      },
      {
        name: 'Expenses',
        data: [20, 25, 28, 32, 30, 45, 50, 60, 65, 50, 55, 60]
      }
    ],
    categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  };

  const chartOptions = {
    chart: {
      type: 'bar',
      toolbar: {
        show: false,
      },
      background: 'transparent'
    },
    theme: {
      mode: isDark ? 'dark' : 'light' 
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: '55%',
        borderRadius: 6,
      }
    },
    dataLabels: {
      enabled: false
    },
    stroke: {
      show: true,
      width: 2,
      colors: ['transparent']
    },
    grid: {
      borderColor: isDark ? '#475569' : '#e2e8f0' 
    },
    xaxis: {
      categories: chartData.categories,
      labels: {
        style: {
          colors: isDark ? '#cbd5e1' : '#64748b', 
          fontSize: '12px'
        }
      }
    },
    yaxis: {
      title: {
        text: 'Amount ($)',
        style: {
          color: isDark ? '#cbd5e1' : '#64748b'
        }
      },
      labels: {
        style: {
          colors: isDark ? '#cbd5e1' : '#64748b'
        }
      }
    },
    fill: {
      opacity: 1,
      colors: isDark
        ? ['#60a5fa', '#94a3b8'] 
        : ['#3b82f6', '#cbd5e1']
    },
    tooltip: {
      theme: isDark ? 'dark' : 'light', 
      y: {
        formatter: function (val) {
          return '$ ' + val;
        }
      }
    },
    legend: {
      position: 'top',
      horizontalAlign: 'right',
      floating: true,
      offsetY: -30,
      fontSize: '12px',
      labels: {
        colors: isDark ? '#cbd5e1' : '#64748b'
      }
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800 dark:text-white rounded-lg p-3 shadow-md border border-slate-300 dark:border-slate-500">
      <h2 className="text-xl font-bold mb-2 dark:text-white">Revenue Overview</h2>
      <p className="text-gray-500 mb-4 dark:text-white">Monthly revenue and expenses</p>
      <ReactApexChart
        options={chartOptions}
        series={chartData.series}
        type="bar"
        height={400}
      />
    </div>
  );
}

export default BerChart;