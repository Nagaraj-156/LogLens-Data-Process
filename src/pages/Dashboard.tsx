import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Clock, AlertCircle, Cpu, HardDrive, Server, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FileUpload } from '@/components/FileUpload';
import { MetricCard } from '@/components/MetricCard';
import { AlertBanner } from '@/components/AlertBanner';
import { ResponseTimeChart, ErrorDistributionChart, CpuMemoryChart, ServerRequestsChart } from '@/components/Charts';
import { ReportSection } from '@/components/ReportSection';
import { LogEntry, ProcessedMetrics, Report } from '@/types/logData';
import { processLogs, generateReport } from '@/lib/logProcessor';
import { generateSampleLogs } from '@/lib/sampleLogData';

const Dashboard = () => {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [metrics, setMetrics] = useState<ProcessedMetrics | null>(null);
  const [report, setReport] = useState<Report | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleDataLoaded = async (data: LogEntry[]) => {
    setIsProcessing(true);
    setLogs(data);
    
    // Simulate processing delay for demonstration
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const processedMetrics = processLogs(data);
    const generatedReport = generateReport(processedMetrics);
    
    setMetrics(processedMetrics);
    setReport(generatedReport);
    setIsProcessing(false);
  };

  const loadSampleData = () => {
    const sampleLogs = generateSampleLogs(100);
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
                  {logs.length > 0 ? `${logs.length} log entries loaded` : 'Upload logs to begin analysis'}
                </p>
              </div>
            </div>
            
            {!metrics && (
              <Button variant="outline" onClick={loadSampleData}>
                Load Sample Data
              </Button>
            )}
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        {/* Upload Section */}
        {!metrics && !isProcessing && (
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-2">Upload Log Files</h2>
              <p className="text-muted-foreground">
                Upload your server logs in CSV or JSON format to begin analysis
              </p>
            </div>
            <FileUpload onDataLoaded={handleDataLoaded} />
          </div>
        )}

        {/* Processing State */}
        {isProcessing && (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">Processing Log Data</h3>
            <p className="text-muted-foreground">Simulating large-scale data aggregation...</p>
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
                <p className="text-2xl font-bold text-foreground">{metrics.totalRequests}</p>
                <p className="text-sm text-muted-foreground">Total Requests</p>
              </div>
              <div className="p-4 bg-card rounded-xl border border-border text-center">
                <p className="text-2xl font-bold text-foreground">{Object.keys(metrics.requestsPerServer).length}</p>
                <p className="text-sm text-muted-foreground">Servers Analyzed</p>
              </div>
              <div className="p-4 bg-card rounded-xl border border-border text-center">
                <p className="text-2xl font-bold text-foreground">{metrics.bottlenecks.length}</p>
                <p className="text-sm text-muted-foreground">Bottlenecks Found</p>
              </div>
              <div className="p-4 bg-card rounded-xl border border-border text-center">
                <p className="text-2xl font-bold text-foreground">
                  {metrics.responseTimeTrend.length * 5}
                </p>
                <p className="text-sm text-muted-foreground">Data Points</p>
              </div>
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
