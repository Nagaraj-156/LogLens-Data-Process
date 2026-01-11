import { Link } from 'react-router-dom';
import { ArrowRight, Database, Activity, AlertTriangle, FileText, Server, Cpu } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Landing = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="hero-gradient min-h-[80vh] flex items-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.03%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-50" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/20 rounded-full text-primary-foreground/80 text-sm font-medium mb-6">
              <Database className="w-4 h-4" />
              Cloud Computing Assignment
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
              Large-Scale Log Data Analysis for{' '}
              <span className="text-primary-foreground/80">System Performance Metrics</span>
            </h1>
            
            <p className="text-xl text-primary-foreground/70 mb-8 max-w-2xl">
              A comprehensive web-based system for analyzing cloud server logs, detecting performance bottlenecks, 
              and generating actionable insights using simulated large-scale data processing techniques.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/dashboard">
                <Button className="btn-hero text-lg">
                  Open Dashboard
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Objectives Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">Project Objectives</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              This system demonstrates key concepts in cloud log analytics and performance monitoring
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Server className="w-8 h-8" />,
                title: 'Log Data Ingestion',
                description: 'Upload and parse server logs in CSV or JSON format with support for multiple log fields'
              },
              {
                icon: <Cpu className="w-8 h-8" />,
                title: 'Simulated Processing',
                description: 'Loop-based aggregation simulating MapReduce-style distributed data processing'
              },
              {
                icon: <Activity className="w-8 h-8" />,
                title: 'Performance Metrics',
                description: 'Calculate average latency, error rates, CPU/memory usage, and request distribution'
              },
              {
                icon: <AlertTriangle className="w-8 h-8" />,
                title: 'Bottleneck Detection',
                description: 'Identify high latency events, CPU spikes, and error patterns automatically'
              },
              {
                icon: <FileText className="w-8 h-8" />,
                title: 'Automated Reports',
                description: 'Generate performance summaries with issues, causes, and optimization suggestions'
              },
              {
                icon: <Database className="w-8 h-8" />,
                title: 'Scalability Concepts',
                description: 'Learn how this approach scales with Spark, Hadoop, BigQuery, and AWS EMR'
              },
            ].map((item, index) => (
              <div key={index} className="metric-card">
                <div className="p-3 w-fit rounded-xl bg-primary/10 text-primary mb-4">
                  {item.icon}
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-6">
          <h3 className="text-center text-lg font-semibold text-foreground mb-8">Technology Stack</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {['React', 'TypeScript', 'Chart.js', 'Tailwind CSS', 'Lovable Cloud'].map(tech => (
              <span key={tech} className="px-4 py-2 bg-card border border-border rounded-lg text-sm font-medium text-foreground">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-card border-t border-border">
        <div className="container mx-auto px-6 text-center text-muted-foreground text-sm">
          Cloud Computing Assignment - Log Data Analysis System
        </div>
      </footer>
    </div>
  );
};

export default Landing;
