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

// Real-time anomaly detection types
export interface Anomaly {
  id: string;
  type: 'high_latency' | 'cpu_spike' | 'error_spike' | 'memory_warning';
  severity: 'warning' | 'critical';
  serverName: string;
  value: number;
  threshold: number;
  timestamp: string;
  acknowledged: boolean;
}

export interface StreamingPipelineStatus {
  isActive: boolean;
  throughput: number;
  latency: number;
  processedCount: number;
  errorCount: number;
  partitions: number;
}

// Ingestion architecture types
export interface IngestionPartition {
  id: number;
  serverRange: string;
  load: number;
  status: 'active' | 'idle' | 'overloaded';
  messagesPerSecond: number;
}

export interface LoadBalancerStats {
  totalServers: number;
  activePartitions: number;
  messagesPerSecond: number;
  avgPartitionLoad: number;
}

// Monitoring platform comparison
export interface MonitoringPlatform {
  name: string;
  provider: string;
  strengths: string[];
  weaknesses: string[];
  scalability: 'Low' | 'Medium' | 'High' | 'Very High';
  integrations: string[];
  pricing: string;
  bestFor: string;
}

// Datacenter architecture types
export interface Datacenter {
  id: string;
  name: string;
  region: string;
  status: 'active' | 'standby' | 'failover';
  latency: number;
  replicationLag: number;
  servers: number;
}

export interface ConsistencyModel {
  name: string;
  description: string;
  tradeoffs: string[];
  useCase: string;
}
