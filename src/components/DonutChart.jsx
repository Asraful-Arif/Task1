import ReactApexChart from "react-apexcharts";
import { useSelector } from "react-redux";

const DonutChart = () => {
  const theme = useSelector((state) => state.theme.mode); 
  const isDark = theme === "dark";

  const chartData = {
    series: [45, 30, 15, 10],
    labels: ["Electronics", "Clothing", "Books", "Other"],
  };

  const chartOptions = {
    chart: {
      type: "donut",
      background: "transparent",
      toolbar: {
        show: false,
      },
    },
    theme: {
      mode: isDark ? "dark" : "light",
    },
    colors: isDark
      ? ["#60a5fa", "#c084fc", "#34d399", "#fbbf24"]
      : ["#3b82f6", "#a855f7", "#10b981", "#f59e0b"],
    labels: chartData.labels,
    plotOptions: {
      pie: {
        donut: {
          size: "65%",
          labels: {
            show: false,
          },
        },
      },
    },
    dataLabels: {
      enabled: true,
      style: {
        colors: ["#ffffff"],
      },
      formatter: function (val) {
        return val.toFixed(0) + "%";
      },
    },
    legend: {
      position: "right",
      offsetY: 50,
      labels: {
        colors: isDark ? "#e5e7eb" : "#374151",
      },
    },
    stroke: {
      colors: isDark ? ["#1f2937"] : ["#ffffff"],
    },
    tooltip: {
      theme: isDark ? "dark" : "light", 
    },
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-5  dark:border-slate-500">
      <h2 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
        Sales by Category
      </h2>
      <p className="text-gray-500 dark:text-gray-400 mb-4">
        Product distribution
      </p>
      <ReactApexChart
        options={chartOptions}
        series={chartData.series}
        type="donut"
        height={400}
      />
    </div>
  );
};

export default DonutChart;