export interface LogEntry {
  timestamp: string;
  serverName: string;
  responseTime: number;
  cpuUsage: number;
  memoryUsage: number;
  errorCode: number;
}

export interface ProcessedMetrics {
  avgResponseTime: number;
  errorRate: number;
  peakCpuUsage: number;
  peakMemoryUsage: number;
  totalRequests: number;
  requestsPerServer: Record<string, number>;
  responseTimeTrend: { timestamp: string; value: number }[];
  errorDistribution: Record<string, number>;
  cpuMemoryTrend: { timestamp: string; cpu: number; memory: number }[];
  bottlenecks: Bottleneck[];
}

export interface Bottleneck {
  type: 'latency' | 'error' | 'cpu';
  severity: 'warning' | 'critical';
  message: string;
  timestamp?: string;
  value: number;
}

export interface Report {
  issues: string[];
  causes: string[];
  suggestions: string[];
  overallHealth: 'good' | 'warning' | 'critical';
}
