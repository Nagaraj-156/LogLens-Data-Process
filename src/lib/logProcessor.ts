import { LogEntry, ProcessedMetrics, Bottleneck, Report } from '@/types/logData';

// Simulates large-scale processing using loop-based aggregation
export const processLogs = (logs: LogEntry[]): ProcessedMetrics => {
  if (logs.length === 0) {
    return {
      avgResponseTime: 0,
      errorRate: 0,
      peakCpuUsage: 0,
      peakMemoryUsage: 0,
      totalRequests: 0,
      requestsPerServer: {},
      responseTimeTrend: [],
      errorDistribution: {},
      cpuMemoryTrend: [],
      bottlenecks: [],
    };
  }

  // Aggregation variables (simulating MapReduce-style processing)
  let totalResponseTime = 0;
  let errorCount = 0;
  let peakCpu = 0;
  let peakMemory = 0;
  const serverCounts: Record<string, number> = {};
  const errorCounts: Record<string, number> = { '200': 0, '404': 0, '500': 0 };
  const bottlenecks: Bottleneck[] = [];

  // Response time trend (sample every 5 entries for chart readability)
  const responseTimeTrend: { timestamp: string; value: number }[] = [];
  const cpuMemoryTrend: { timestamp: string; cpu: number; memory: number }[] = [];

  // Loop-based aggregation (simulates distributed processing)
  for (let i = 0; i < logs.length; i++) {
    const log = logs[i];

    // Aggregate response time
    totalResponseTime += log.responseTime;

    // Count errors
    if (log.errorCode !== 200) {
      errorCount++;
    }

    // Track peak usage
    if (log.cpuUsage > peakCpu) peakCpu = log.cpuUsage;
    if (log.memoryUsage > peakMemory) peakMemory = log.memoryUsage;

    // Count requests per server
    serverCounts[log.serverName] = (serverCounts[log.serverName] || 0) + 1;

    // Count error distribution
    const errorKey = String(log.errorCode);
    errorCounts[errorKey] = (errorCounts[errorKey] || 0) + 1;

    // Sample for trends (every 5th entry)
    if (i % 5 === 0) {
      const time = new Date(log.timestamp).toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
      });
      responseTimeTrend.push({ timestamp: time, value: log.responseTime });
      cpuMemoryTrend.push({ timestamp: time, cpu: log.cpuUsage, memory: log.memoryUsage });
    }

    // Bottleneck detection
    if (log.responseTime > 1000) {
      bottlenecks.push({
        type: 'latency',
        severity: log.responseTime > 1500 ? 'critical' : 'warning',
        message: `High latency detected on ${log.serverName}: ${log.responseTime.toFixed(0)}ms`,
        timestamp: log.timestamp,
        value: log.responseTime,
      });
    }

    if (log.cpuUsage > 80) {
      bottlenecks.push({
        type: 'cpu',
        severity: log.cpuUsage > 90 ? 'critical' : 'warning',
        message: `High CPU usage on ${log.serverName}: ${log.cpuUsage.toFixed(1)}%`,
        timestamp: log.timestamp,
        value: log.cpuUsage,
      });
    }

    if (log.errorCode === 500) {
      bottlenecks.push({
        type: 'error',
        severity: 'critical',
        message: `Server error (500) on ${log.serverName}`,
        timestamp: log.timestamp,
        value: 500,
      });
    }
  }

  // Calculate final metrics
  const avgResponseTime = totalResponseTime / logs.length;
  const errorRate = (errorCount / logs.length) * 100;

  return {
    avgResponseTime,
    errorRate,
    peakCpuUsage: peakCpu,
    peakMemoryUsage: peakMemory,
    totalRequests: logs.length,
    requestsPerServer: serverCounts,
    responseTimeTrend,
    errorDistribution: errorCounts,
    cpuMemoryTrend,
    bottlenecks: bottlenecks.slice(0, 10), // Limit to top 10 bottlenecks
  };
};

// Generate automated report based on metrics
export const generateReport = (metrics: ProcessedMetrics): Report => {
  const issues: string[] = [];
  const causes: string[] = [];
  const suggestions: string[] = [];

  // Analyze response time
  if (metrics.avgResponseTime > 500) {
    issues.push(`Average response time (${metrics.avgResponseTime.toFixed(0)}ms) exceeds acceptable threshold of 500ms`);
    causes.push('Possible database query bottlenecks or insufficient server resources');
    suggestions.push('Consider implementing query optimization, caching layers, or horizontal scaling');
  }

  // Analyze error rate
  if (metrics.errorRate > 5) {
    issues.push(`Error rate (${metrics.errorRate.toFixed(1)}%) exceeds 5% threshold`);
    causes.push('Application bugs, resource exhaustion, or external service failures');
    suggestions.push('Review error logs, implement circuit breakers, and add retry mechanisms');
  }

  // Analyze CPU usage
  if (metrics.peakCpuUsage > 80) {
    issues.push(`Peak CPU usage (${metrics.peakCpuUsage.toFixed(1)}%) indicates potential resource constraints`);
    causes.push('CPU-intensive operations or insufficient compute capacity');
    suggestions.push('Profile application for CPU hotspots, consider vertical or horizontal scaling');
  }

  // Analyze memory usage
  if (metrics.peakMemoryUsage > 75) {
    issues.push(`Peak memory usage (${metrics.peakMemoryUsage.toFixed(1)}%) may cause performance degradation`);
    causes.push('Memory leaks, inefficient data structures, or large dataset processing');
    suggestions.push('Implement memory profiling, review garbage collection patterns, consider pagination');
  }

  // Analyze bottlenecks
  const latencyBottlenecks = metrics.bottlenecks.filter(b => b.type === 'latency').length;
  const cpuBottlenecks = metrics.bottlenecks.filter(b => b.type === 'cpu').length;

  if (latencyBottlenecks > 3) {
    issues.push(`${latencyBottlenecks} high latency events detected during analysis period`);
    causes.push('Network congestion, slow database queries, or unoptimized API calls');
    suggestions.push('Implement CDN, optimize database indexes, use connection pooling');
  }

  if (cpuBottlenecks > 3) {
    issues.push(`${cpuBottlenecks} CPU spike events detected`);
    causes.push('Synchronous processing, inefficient algorithms, or traffic spikes');
    suggestions.push('Implement async processing, use message queues, enable auto-scaling');
  }

  // If no issues found
  if (issues.length === 0) {
    issues.push('No significant performance issues detected');
    causes.push('System is operating within normal parameters');
    suggestions.push('Continue monitoring and consider implementing alerting for proactive detection');
  }

  // Determine overall health
  let overallHealth: 'good' | 'warning' | 'critical' = 'good';
  if (metrics.errorRate > 10 || metrics.peakCpuUsage > 90 || metrics.avgResponseTime > 1000) {
    overallHealth = 'critical';
  } else if (metrics.errorRate > 5 || metrics.peakCpuUsage > 80 || metrics.avgResponseTime > 500) {
    overallHealth = 'warning';
  }

  return { issues, causes, suggestions, overallHealth };
};
