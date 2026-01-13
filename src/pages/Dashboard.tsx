import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Clock, AlertCircle, Cpu, HardDrive, Server, Loader2, Layers } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FileUpload } from '@/components/FileUpload';
import { MetricCard } from '@/components/MetricCard';
import { AlertBanner } from '@/components/AlertBanner';
import { ResponseTimeChart, ErrorDistributionChart, CpuMemoryChart, ServerRequestsChart } from '@/components/Charts';
import { ReportSection } from '@/components/ReportSection';
import { IngestionArchitecture } from '@/components/IngestionArchitecture';
import { MonitoringComparison } from '@/components/MonitoringComparison';
import { DatacenterArchitecture } from '@/components/DatacenterArchitecture';
import { RealTimeAnomalyDetection } from '@/components/RealTimeAnomalyDetection';
import { LogEntry, ProcessedMetrics, Report } from '@/types/logData';
import { processLogs, generateReport } from '@/lib/logProcessor';
import { generateSampleLogs } from '@/lib/sampleLogData';

const Dashboard = () => {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [metrics, setMetrics] = useState<ProcessedMetrics | null>(null);
  const [report, setReport] = useState<Report | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [serverCount, setServerCount] = useState(10000);

  const handleDataLoaded = async (data: LogEntry[]) => {
    setIsProcessing(true);
    setLogs(data);
    
    // Simulate processing delay for demonstration
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const processedMetrics = processLogs(data);
    const generatedReport = generateReport(processedMetrics);
    
    setMetrics(processedMetrics);
    setReport(generatedReport);
    setIsProcessing(false);
  };

  const loadSampleData = () => {
    const sampleLogs = generateSampleLogs(100000); // 100k logs from 10k servers
    handleDataLoaded(sampleLogs);
  };

  const getVariant = (value: number, thresholds: { warning: number; danger: number }) => {
    if (value >= thresholds.danger) return 'danger';
    if (value >= thresholds.warning) return 'warning';
    return 'success';
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/95 backdrop-blur border-b border-border">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
              </Link>
              <div>
                <h1 className="text-xl font-bold text-foreground">Log Analysis Dashboard</h1>
                <p className="text-sm text-muted-foreground">
                  {logs.length > 0 
                    ? `${logs.length.toLocaleString()} log entries from ${Object.keys(metrics?.requestsPerServer || {}).length.toLocaleString()} servers` 
                    : 'Upload logs or load sample data (10,000 servers)'}
                </p>
              </div>
            </div>
            
            {!metrics && (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full">
                  <Server className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium text-primary">{serverCount.toLocaleString()} Servers</span>
                </div>
                <Button variant="default" onClick={loadSampleData}>
                  <Layers className="w-4 h-4 mr-2" />
                  Load 10K Server Data
                </Button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        {/* Upload Section */}
        {!metrics && !isProcessing && (
          <div className="space-y-8">
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-2">Upload Log Files</h2>
                <p className="text-muted-foreground">
                  Upload your server logs in CSV or JSON format, or load sample data from 10,000 servers
                </p>
              </div>
              <FileUpload onDataLoaded={handleDataLoaded} />
            </div>

            {/* Cloud-Scale Features Preview */}
            <div className="space-y-8 mt-12">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-foreground mb-2">Cloud-Scale Architecture</h2>
                <p className="text-muted-foreground">
                  Explore advanced infrastructure patterns for large-scale log analysis
                </p>
              </div>
              
              <IngestionArchitecture totalServers={serverCount} />
              <MonitoringComparison />
              <DatacenterArchitecture />
              <RealTimeAnomalyDetection serverCount={serverCount} />
            </div>
          </div>
        )}

        {/* Processing State */}
        {isProcessing && (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">Processing Log Data</h3>
            <p className="text-muted-foreground">Analyzing {logs.length.toLocaleString()} entries from 10,000 servers...</p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {['Ingesting', 'Partitioning', 'Aggregating', 'Detecting Anomalies', 'Generating Report'].map((step, i) => (
                <span key={step} className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full animate-pulse" style={{ animationDelay: `${i * 200}ms` }}>
                  {step}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Dashboard Content */}
        {metrics && report && !isProcessing && (
          <div className="space-y-8">
            {/* Metrics Cards */}
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">Performance Overview</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <MetricCard
                  title="Average Latency"
                  value={metrics.avgResponseTime.toFixed(0)}
                  unit="ms"
                  icon={<Clock className="w-6 h-6" />}
                  variant={getVariant(metrics.avgResponseTime, { warning: 500, danger: 1000 })}
                  subtitle={metrics.avgResponseTime > 500 ? 'Above threshold' : 'Within threshold'}
                />
                <MetricCard
                  title="Error Rate"
                  value={metrics.errorRate.toFixed(1)}
                  unit="%"
                  icon={<AlertCircle className="w-6 h-6" />}
                  variant={getVariant(metrics.errorRate, { warning: 5, danger: 10 })}
                  subtitle={`${Math.round(metrics.totalRequests * metrics.errorRate / 100)} errors`}
                />
                <MetricCard
                  title="Peak CPU Usage"
                  value={metrics.peakCpuUsage.toFixed(0)}
                  unit="%"
                  icon={<Cpu className="w-6 h-6" />}
                  variant={getVariant(metrics.peakCpuUsage, { warning: 80, danger: 90 })}
                  subtitle="Maximum recorded"
                />
                <MetricCard
                  title="Peak Memory"
                  value={metrics.peakMemoryUsage.toFixed(0)}
                  unit="%"
                  icon={<HardDrive className="w-6 h-6" />}
                  variant={getVariant(metrics.peakMemoryUsage, { warning: 75, danger: 90 })}
                  subtitle="Maximum recorded"
                />
              </div>
            </section>

            {/* Additional Stats */}
            <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-card rounded-xl border border-border text-center">
                <p className="text-2xl font-bold text-foreground">{metrics.totalRequests.toLocaleString()}</p>
                <p className="text-sm text-muted-foreground">Total Requests</p>
              </div>
              <div className="p-4 bg-card rounded-xl border border-border text-center">
                <p className="text-2xl font-bold text-foreground">{Object.keys(metrics.requestsPerServer).length.toLocaleString()}</p>
                <p className="text-sm text-muted-foreground">Servers Analyzed</p>
              </div>
              <div className="p-4 bg-card rounded-xl border border-border text-center">
                <p className="text-2xl font-bold text-foreground">{metrics.bottlenecks.length}</p>
                <p className="text-sm text-muted-foreground">Bottlenecks Found</p>
              </div>
              <div className="p-4 bg-card rounded-xl border border-border text-center">
                <p className="text-2xl font-bold text-foreground">
                  {(metrics.responseTimeTrend.length * 5).toLocaleString()}
                </p>
                <p className="text-sm text-muted-foreground">Data Points</p>
              </div>
            </section>

            {/* Real-Time Anomaly Detection */}
            <section>
              <RealTimeAnomalyDetection serverCount={Object.keys(metrics.requestsPerServer).length} />
            </section>

            {/* Bottleneck Alerts */}
            {metrics.bottlenecks.length > 0 && (
              <section className="bg-card rounded-xl border border-border p-6">
                <AlertBanner bottlenecks={metrics.bottlenecks} />
              </section>
            )}

            {/* Charts Grid */}
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">Analytics Charts</h2>
              <div className="grid lg:grid-cols-2 gap-6">
                <ResponseTimeChart metrics={metrics} />
                <ErrorDistributionChart metrics={metrics} />
                <CpuMemoryChart metrics={metrics} />
                <ServerRequestsChart metrics={metrics} />
              </div>
            </section>

            {/* Report Section */}
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">Analysis Report</h2>
              <ReportSection report={report} />
            </section>

            {/* Cloud-Scale Architecture */}
            <section className="space-y-6">
              <h2 className="text-xl font-semibold text-foreground">Cloud-Scale Infrastructure</h2>
              <IngestionArchitecture totalServers={Object.keys(metrics.requestsPerServer).length} />
              <MonitoringComparison />
              <DatacenterArchitecture />
            </section>

            {/* Reset Button */}
            <div className="text-center pt-8">
              <Button 
                variant="outline" 
                onClick={() => { setLogs([]); setMetrics(null); setReport(null); }}
              >
                Upload New Logs
              </Button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
