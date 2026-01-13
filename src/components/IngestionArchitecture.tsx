import { useState, useEffect } from 'react';
import { Server, Layers, ArrowRight, Activity, Zap, Database } from 'lucide-react';
import { IngestionPartition, LoadBalancerStats } from '@/types/logData';

interface IngestionArchitectureProps {
  totalServers: number;
}

export const IngestionArchitecture = ({ totalServers }: IngestionArchitectureProps) => {
  const [partitions, setPartitions] = useState<IngestionPartition[]>([]);
  const [stats, setStats] = useState<LoadBalancerStats>({
    totalServers,
    activePartitions: 10,
    messagesPerSecond: 0,
    avgPartitionLoad: 0,
  });

  // Simulate real-time ingestion metrics
  useEffect(() => {
    const initialPartitions: IngestionPartition[] = Array.from({ length: 10 }, (_, i) => ({
      id: i,
      serverRange: `${i * 1000 + 1}-${(i + 1) * 1000}`,
      load: 30 + Math.random() * 40,
      status: 'active' as const,
      messagesPerSecond: Math.floor(500 + Math.random() * 1000),
    }));
    setPartitions(initialPartitions);

    const interval = setInterval(() => {
      setPartitions(prev => prev.map(p => ({
        ...p,
        load: Math.min(100, Math.max(20, p.load + (Math.random() - 0.5) * 20)),
        messagesPerSecond: Math.floor(500 + Math.random() * 1000),
        status: p.load > 85 ? 'overloaded' : p.load < 30 ? 'idle' : 'active',
      })));

      setStats(prev => ({
        ...prev,
        messagesPerSecond: Math.floor(5000 + Math.random() * 3000),
        avgPartitionLoad: Math.floor(40 + Math.random() * 30),
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-success';
      case 'idle': return 'bg-info';
      case 'overloaded': return 'bg-destructive';
      default: return 'bg-muted';
    }
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Layers className="w-6 h-6 text-primary" />
          <h3 className="text-xl font-semibold text-foreground">Large-Scale Log Ingestion Architecture</h3>
        </div>
        <span className="px-3 py-1 bg-success/10 text-success text-sm font-medium rounded-full">
          {totalServers.toLocaleString()} Servers
        </span>
      </div>

      {/* Architecture Diagram */}
      <div className="bg-muted/30 rounded-lg p-6 border border-border">
        <h4 className="font-semibold text-foreground mb-4">📊 Kafka-Style Ingestion Pipeline</h4>
        
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
          {/* Log Producers */}
          <div className="flex flex-col items-center gap-2 p-4 bg-card rounded-lg border border-border min-w-[140px]">
            <Server className="w-8 h-8 text-primary" />
            <span className="text-sm font-medium text-foreground">Log Producers</span>
            <span className="text-xs text-muted-foreground">{totalServers.toLocaleString()} servers</span>
          </div>

          <ArrowRight className="w-6 h-6 text-muted-foreground rotate-90 lg:rotate-0" />

          {/* Load Balancer */}
          <div className="flex flex-col items-center gap-2 p-4 bg-primary/10 rounded-lg border border-primary/20 min-w-[140px]">
            <Zap className="w-8 h-8 text-primary" />
            <span className="text-sm font-medium text-foreground">Load Balancer</span>
            <span className="text-xs text-muted-foreground">{stats.messagesPerSecond.toLocaleString()} msg/s</span>
          </div>

          <ArrowRight className="w-6 h-6 text-muted-foreground rotate-90 lg:rotate-0" />

          {/* Kafka Brokers */}
          <div className="flex flex-col items-center gap-2 p-4 bg-warning/10 rounded-lg border border-warning/20 min-w-[140px]">
            <Layers className="w-8 h-8 text-warning" />
            <span className="text-sm font-medium text-foreground">Message Queue</span>
            <span className="text-xs text-muted-foreground">10 Partitions</span>
          </div>

          <ArrowRight className="w-6 h-6 text-muted-foreground rotate-90 lg:rotate-0" />

          {/* Stream Processors */}
          <div className="flex flex-col items-center gap-2 p-4 bg-success/10 rounded-lg border border-success/20 min-w-[140px]">
            <Activity className="w-8 h-8 text-success" />
            <span className="text-sm font-medium text-foreground">Stream Processor</span>
            <span className="text-xs text-muted-foreground">Spark/Flink</span>
          </div>

          <ArrowRight className="w-6 h-6 text-muted-foreground rotate-90 lg:rotate-0" />

          {/* Data Store */}
          <div className="flex flex-col items-center gap-2 p-4 bg-info/10 rounded-lg border border-info/20 min-w-[140px]">
            <Database className="w-8 h-8 text-info" />
            <span className="text-sm font-medium text-foreground">Data Store</span>
            <span className="text-xs text-muted-foreground">Time-Series DB</span>
          </div>
        </div>
      </div>

      {/* Partition Status */}
      <div>
        <h4 className="font-semibold text-foreground mb-3">Partition Load Distribution</h4>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {partitions.map(partition => (
            <div 
              key={partition.id}
              className="p-3 bg-muted/50 rounded-lg border border-border"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-foreground">P{partition.id}</span>
                <div className={`w-2 h-2 rounded-full ${getStatusColor(partition.status)}`} />
              </div>
              <div className="w-full bg-muted rounded-full h-2 mb-1">
                <div 
                  className={`h-2 rounded-full transition-all duration-500 ${
                    partition.load > 85 ? 'bg-destructive' : 
                    partition.load > 60 ? 'bg-warning' : 'bg-success'
                  }`}
                  style={{ width: `${partition.load}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{partition.load.toFixed(0)}%</span>
                <span>{partition.messagesPerSecond} msg/s</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 bg-primary/5 rounded-lg border border-primary/10 text-center">
          <p className="text-2xl font-bold text-primary">{stats.messagesPerSecond.toLocaleString()}</p>
          <p className="text-sm text-muted-foreground">Messages/sec</p>
        </div>
        <div className="p-4 bg-success/5 rounded-lg border border-success/10 text-center">
          <p className="text-2xl font-bold text-success">{stats.activePartitions}</p>
          <p className="text-sm text-muted-foreground">Active Partitions</p>
        </div>
        <div className="p-4 bg-warning/5 rounded-lg border border-warning/10 text-center">
          <p className="text-2xl font-bold text-warning">{stats.avgPartitionLoad}%</p>
          <p className="text-sm text-muted-foreground">Avg Partition Load</p>
        </div>
        <div className="p-4 bg-info/5 rounded-lg border border-info/10 text-center">
          <p className="text-2xl font-bold text-info">&lt;10ms</p>
          <p className="text-sm text-muted-foreground">Ingestion Latency</p>
        </div>
      </div>

      {/* Technical Details */}
      <div className="bg-muted/30 rounded-lg p-4 border border-border">
        <h4 className="font-semibold text-foreground mb-2">🔧 Implementation Details</h4>
        <ul className="grid md:grid-cols-2 gap-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary" />
            Consistent hashing for server-to-partition mapping
          </li>
          <li className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary" />
            Auto-scaling partitions based on load
          </li>
          <li className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary" />
            At-least-once delivery guarantee
          </li>
          <li className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary" />
            Parallel consumer groups for processing
          </li>
        </ul>
      </div>
    </div>
  );
};
