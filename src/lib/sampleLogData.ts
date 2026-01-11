import { LogEntry } from '@/types/logData';

// Generate sample log data for demonstration
export const generateSampleLogs = (count: number = 100): LogEntry[] => {
  const servers = ['web-server-01', 'web-server-02', 'api-server-01', 'db-server-01', 'cache-server-01'];
  const errorCodes = [200, 200, 200, 200, 200, 200, 200, 404, 500, 200]; // Weighted towards 200
  
  const logs: LogEntry[] = [];
  const startTime = new Date('2024-01-15T08:00:00');

  for (let i = 0; i < count; i++) {
    const timestamp = new Date(startTime.getTime() + i * 60000); // 1 minute intervals
    const server = servers[Math.floor(Math.random() * servers.length)];
    
    // Simulate some spikes for bottleneck detection
    const hasLatencySpike = Math.random() < 0.1;
    const hasCpuSpike = Math.random() < 0.08;
    
    logs.push({
      timestamp: timestamp.toISOString(),
      serverName: server,
      responseTime: hasLatencySpike ? 1200 + Math.random() * 800 : 100 + Math.random() * 400,
      cpuUsage: hasCpuSpike ? 85 + Math.random() * 15 : 30 + Math.random() * 40,
      memoryUsage: 40 + Math.random() * 35,
      errorCode: errorCodes[Math.floor(Math.random() * errorCodes.length)],
    });
  }

  return logs;
};

// Sample CSV content for download
export const sampleCSVContent = `timestamp,serverName,responseTime,cpuUsage,memoryUsage,errorCode
2024-01-15T08:00:00.000Z,web-server-01,245,45,52,200
2024-01-15T08:01:00.000Z,api-server-01,1350,88,61,200
2024-01-15T08:02:00.000Z,web-server-02,189,38,48,200
2024-01-15T08:03:00.000Z,db-server-01,420,55,72,500
2024-01-15T08:04:00.000Z,cache-server-01,85,25,35,200
2024-01-15T08:05:00.000Z,web-server-01,1580,92,68,200
2024-01-15T08:06:00.000Z,api-server-01,312,48,55,404
2024-01-15T08:07:00.000Z,web-server-02,278,42,51,200
2024-01-15T08:08:00.000Z,db-server-01,1890,95,78,500
2024-01-15T08:09:00.000Z,cache-server-01,95,28,38,200
2024-01-15T08:10:00.000Z,web-server-01,210,40,50,200
2024-01-15T08:11:00.000Z,api-server-01,1120,82,62,200
2024-01-15T08:12:00.000Z,web-server-02,165,35,45,200
2024-01-15T08:13:00.000Z,db-server-01,380,52,70,200
2024-01-15T08:14:00.000Z,cache-server-01,78,22,32,200
2024-01-15T08:15:00.000Z,web-server-01,1450,89,65,500
2024-01-15T08:16:00.000Z,api-server-01,295,45,54,200
2024-01-15T08:17:00.000Z,web-server-02,1680,91,75,200
2024-01-15T08:18:00.000Z,db-server-01,410,54,71,404
2024-01-15T08:19:00.000Z,cache-server-01,88,26,36,200`;
