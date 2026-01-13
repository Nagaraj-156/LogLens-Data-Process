import { useState, useEffect, useCallback } from 'react';
import { AlertTriangle, Bell, Activity, Zap, CheckCircle, XCircle, TrendingUp } from 'lucide-react';
import { Anomaly, StreamingPipelineStatus } from '@/types/logData';
import { Button } from '@/components/ui/button';

interface RealTimeAnomalyDetectionProps {
  serverCount: number;
}

const anomalyTypes = [
  { type: 'high_latency', label: 'High Latency', threshold: 1000, unit: 'ms', icon: TrendingUp },
  { type: 'cpu_spike', label: 'CPU Spike', threshold: 80, unit: '%', icon: Activity },
  { type: 'error_spike', label: 'Error Spike', threshold: 5, unit: '%', icon: XCircle },
  { type: 'memory_warning', label: 'Memory Warning', threshold: 85, unit: '%', icon: AlertTriangle },
];

const serverPrefixes = ['web-server', 'api-server', 'db-server', 'cache-server', 'auth-server'];

export const RealTimeAnomalyDetection = ({ serverCount }: RealTimeAnomalyDetectionProps) => {
  const [isMonitoring, setIsMonitoring] = useState(true);
  const [anomalies, setAnomalies] = useState<Anomaly[]>([]);
  const [pipelineStatus, setPipelineStatus] = useState<StreamingPipelineStatus>({
    isActive: true,
    throughput: 0,
    latency: 0,
    processedCount: 0,
    errorCount: 0,
    partitions: 10,
  });

  const generateAnomaly = useCallback((): Anomaly | null => {
    if (Math.random() > 0.3) return null; // 30% chance of anomaly

    const typeInfo = anomalyTypes[Math.floor(Math.random() * anomalyTypes.length)];
    const serverPrefix = serverPrefixes[Math.floor(Math.random() * serverPrefixes.length)];
    const serverNum = Math.floor(Math.random() * 1000) + 1;
    
    const severity = Math.random() > 0.6 ? 'critical' : 'warning';
    const multiplier = severity === 'critical' ? 1.5 : 1.2;
    const value = typeInfo.threshold * multiplier * (0.9 + Math.random() * 0.3);

    return {
      id: `anomaly-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      type: typeInfo.type as Anomaly['type'],
      severity,
      serverName: `${serverPrefix}-${String(serverNum).padStart(4, '0')}`,
      value: Math.round(value * 10) / 10,
      threshold: typeInfo.threshold,
      timestamp: new Date().toISOString(),
      acknowledged: false,
    };
  }, []);

  useEffect(() => {
    if (!isMonitoring) return;

    const anomalyInterval = setInterval(() => {
      const newAnomaly = generateAnomaly();
      if (newAnomaly) {
        setAnomalies(prev => [newAnomaly, ...prev].slice(0, 20));
      }
    }, 2000);

    const statsInterval = setInterval(() => {
      setPipelineStatus(prev => ({
        ...prev,
        throughput: Math.floor(8000 + Math.random() * 4000),
        latency: Math.floor(5 + Math.random() * 15),
        processedCount: prev.processedCount + Math.floor(500 + Math.random() * 500),
        errorCount: prev.errorCount + (Math.random() > 0.95 ? 1 : 0),
      }));
    }, 1000);

    return () => {
      clearInterval(anomalyInterval);
      clearInterval(statsInterval);
    };
  }, [isMonitoring, generateAnomaly]);

  const acknowledgeAnomaly = (id: string) => {
    setAnomalies(prev => prev.map(a => 
      a.id === id ? { ...a, acknowledged: true } : a
    ));
  };

  const clearAcknowledged = () => {
    setAnomalies(prev => prev.filter(a => !a.acknowledged));
  };

  const getTypeInfo = (type: string) => {
    return anomalyTypes.find(t => t.type === type) || anomalyTypes[0];
  };

  const criticalCount = anomalies.filter(a => a.severity === 'critical' && !a.acknowledged).length;
  const warningCount = anomalies.filter(a => a.severity === 'warning' && !a.acknowledged).length;

  return (
    <div className="bg-card rounded-xl border border-border p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Bell className="w-6 h-6 text-primary" />
          <h3 className="text-xl font-semibold text-foreground">Real-Time Anomaly Detection</h3>
        </div>
        <div className="flex items-center gap-3">
          {criticalCount > 0 && (
            <span className="px-3 py-1 bg-destructive/10 text-destructive text-sm font-medium rounded-full animate-pulse">
              {criticalCount} Critical
            </span>
          )}
          {warningCount > 0 && (
            <span className="px-3 py-1 bg-warning/10 text-warning text-sm font-medium rounded-full">
              {warningCount} Warning
            </span>
          )}
          <Button
            variant={isMonitoring ? 'default' : 'outline'}
            size="sm"
            onClick={() => setIsMonitoring(!isMonitoring)}
          >
            {isMonitoring ? 'Pause' : 'Resume'}
          </Button>
        </div>
      </div>

      {/* Streaming Pipeline Status */}
      <div className="bg-muted/30 rounded-lg p-4 border border-border">
        <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
          <Zap className="w-5 h-5 text-warning" />
          Spark Streaming Pipeline
        </h4>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="text-center">
            <div className={`w-3 h-3 rounded-full mx-auto mb-1 ${pipelineStatus.isActive ? 'bg-success animate-pulse' : 'bg-destructive'}`} />
            <p className="text-xs text-muted-foreground">Status</p>
            <p className="text-sm font-medium text-foreground">{pipelineStatus.isActive ? 'Active' : 'Stopped'}</p>
          </div>
          <div className="text-center">
            <p className="text-xl font-bold text-primary">{pipelineStatus.throughput.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground">Events/sec</p>
          </div>
          <div className="text-center">
            <p className="text-xl font-bold text-success">{pipelineStatus.latency}ms</p>
            <p className="text-xs text-muted-foreground">Processing Latency</p>
          </div>
          <div className="text-center">
            <p className="text-xl font-bold text-foreground">{pipelineStatus.processedCount.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground">Total Processed</p>
          </div>
          <div className="text-center">
            <p className="text-xl font-bold text-destructive">{pipelineStatus.errorCount}</p>
            <p className="text-xs text-muted-foreground">Errors</p>
          </div>
        </div>
      </div>

      {/* Detection Rules */}
      <div>
        <h4 className="font-semibold text-foreground mb-3">Detection Rules</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {anomalyTypes.map(rule => {
            const Icon = rule.icon;
            return (
              <div key={rule.type} className="p-3 bg-muted/30 rounded-lg border border-border">
                <div className="flex items-center gap-2 mb-1">
                  <Icon className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium text-foreground">{rule.label}</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Threshold: {rule.threshold}{rule.unit}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Anomaly List */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-semibold text-foreground">Live Anomaly Feed</h4>
          <Button variant="ghost" size="sm" onClick={clearAcknowledged}>
            Clear Acknowledged
          </Button>
        </div>

        <div className="space-y-2 max-h-80 overflow-y-auto">
          {anomalies.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <CheckCircle className="w-12 h-12 mx-auto mb-2 text-success" />
              <p>No anomalies detected. System healthy.</p>
            </div>
          ) : (
            anomalies.map(anomaly => {
              const typeInfo = getTypeInfo(anomaly.type);
              const Icon = typeInfo.icon;
              
              return (
                <div 
                  key={anomaly.id}
                  className={`p-3 rounded-lg border flex items-center justify-between gap-4 transition-all ${
                    anomaly.acknowledged 
                      ? 'bg-muted/20 border-border opacity-60'
                      : anomaly.severity === 'critical'
                        ? 'bg-destructive/10 border-destructive/30'
                        : 'bg-warning/10 border-warning/30'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${
                      anomaly.severity === 'critical' ? 'bg-destructive/20' : 'bg-warning/20'
                    }`}>
                      <Icon className={`w-4 h-4 ${
                        anomaly.severity === 'critical' ? 'text-destructive' : 'text-warning'
                      }`} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-foreground">{typeInfo.label}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${
                          anomaly.severity === 'critical' 
                            ? 'bg-destructive/20 text-destructive' 
                            : 'bg-warning/20 text-warning'
                        }`}>
                          {anomaly.severity}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {anomaly.serverName} • {anomaly.value}{typeInfo.unit} (threshold: {anomaly.threshold}{typeInfo.unit})
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">
                      {new Date(anomaly.timestamp).toLocaleTimeString()}
                    </span>
                    {!anomaly.acknowledged && (
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => acknowledgeAnomaly(anomaly.id)}
                      >
                        <CheckCircle className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Alert UI Placeholder */}
      <div className="bg-muted/30 rounded-lg p-4 border border-border">
        <h4 className="font-semibold text-foreground mb-2">📱 Alert Notification Channels</h4>
        <div className="flex flex-wrap gap-2">
          {['Slack', 'PagerDuty', 'Email', 'SMS', 'Webhook', 'Microsoft Teams'].map(channel => (
            <span key={channel} className="px-3 py-1 bg-card text-sm text-muted-foreground rounded-full border border-border">
              {channel}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
