import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import { ProcessedMetrics } from '@/types/logData';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface ChartsProps {
  metrics: ProcessedMetrics;
}

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'bottom' as const,
      labels: {
        padding: 20,
        usePointStyle: true,
        font: { size: 12, family: 'Inter' },
      },
    },
  },
  scales: {
    x: {
      grid: { display: false },
      ticks: { font: { size: 11, family: 'Inter' } },
    },
    y: {
      grid: { color: 'rgba(0,0,0,0.05)' },
      ticks: { font: { size: 11, family: 'Inter' } },
    },
  },
};

export const ResponseTimeChart = ({ metrics }: ChartsProps) => {
  const data = {
    labels: metrics.responseTimeTrend.map(d => d.timestamp),
    datasets: [
      {
        label: 'Response Time (ms)',
        data: metrics.responseTimeTrend.map(d => d.value),
        borderColor: 'hsl(217, 91%, 50%)',
        backgroundColor: 'hsla(217, 91%, 50%, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 3,
        pointHoverRadius: 6,
      },
    ],
  };

  return (
    <div className="chart-container">
      <h3 className="text-lg font-semibold mb-4 text-foreground">Response Time Trend</h3>
      <div className="h-64">
        <Line data={data} options={chartOptions} />
      </div>
    </div>
  );
};

export const ErrorDistributionChart = ({ metrics }: ChartsProps) => {
  const data = {
    labels: ['Success (200)', 'Not Found (404)', 'Server Error (500)'],
    datasets: [
      {
        data: [
          metrics.errorDistribution['200'] || 0,
          metrics.errorDistribution['404'] || 0,
          metrics.errorDistribution['500'] || 0,
        ],
        backgroundColor: [
          'hsl(142, 71%, 45%)',
          'hsl(38, 92%, 50%)',
          'hsl(0, 84%, 60%)',
        ],
        borderWidth: 0,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          padding: 20,
          usePointStyle: true,
          font: { size: 12, family: 'Inter' },
        },
      },
    },
  };

  return (
    <div className="chart-container">
      <h3 className="text-lg font-semibold mb-4 text-foreground">Error Distribution</h3>
      <div className="h-64">
        <Doughnut data={data} options={options} />
      </div>
    </div>
  );
};

export const CpuMemoryChart = ({ metrics }: ChartsProps) => {
  const data = {
    labels: metrics.cpuMemoryTrend.map(d => d.timestamp),
    datasets: [
      {
        label: 'CPU Usage (%)',
        data: metrics.cpuMemoryTrend.map(d => d.cpu),
        borderColor: 'hsl(38, 92%, 50%)',
        backgroundColor: 'hsla(38, 92%, 50%, 0.1)',
        fill: true,
        tension: 0.4,
      },
      {
        label: 'Memory Usage (%)',
        data: metrics.cpuMemoryTrend.map(d => d.memory),
        borderColor: 'hsl(280, 70%, 50%)',
        backgroundColor: 'hsla(280, 70%, 50%, 0.1)',
        fill: true,
        tension: 0.4,
      },
    ],
  };

  return (
    <div className="chart-container">
      <h3 className="text-lg font-semibold mb-4 text-foreground">CPU & Memory Utilization</h3>
      <div className="h-64">
        <Line data={data} options={chartOptions} />
      </div>
    </div>
  );
};

export const ServerRequestsChart = ({ metrics }: ChartsProps) => {
  const servers = Object.keys(metrics.requestsPerServer);
  const counts = Object.values(metrics.requestsPerServer);

  const data = {
    labels: servers,
    datasets: [
      {
        label: 'Request Count',
        data: counts,
        backgroundColor: [
          'hsl(217, 91%, 50%)',
          'hsl(142, 71%, 45%)',
          'hsl(38, 92%, 50%)',
          'hsl(280, 70%, 50%)',
          'hsl(199, 89%, 48%)',
        ],
        borderRadius: 8,
      },
    ],
  };

  return (
    <div className="chart-container">
      <h3 className="text-lg font-semibold mb-4 text-foreground">Requests Per Server</h3>
      <div className="h-64">
        <Bar data={data} options={chartOptions} />
      </div>
    </div>
  );
};
