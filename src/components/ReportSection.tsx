import { Report } from '@/types/logData';
import { FileText, AlertCircle, Lightbulb, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ReportSectionProps {
  report: Report;
}

const healthStyles = {
  good: 'bg-success/10 text-success border-success/20',
  warning: 'bg-warning/10 text-warning border-warning/20',
  critical: 'bg-destructive/10 text-destructive border-destructive/20',
};

const healthLabels = {
  good: 'System Healthy',
  warning: 'Needs Attention',
  critical: 'Critical Issues',
};

export const ReportSection = ({ report }: ReportSectionProps) => {
  return (
    <div className="bg-card rounded-xl border border-border p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <FileText className="w-6 h-6 text-primary" />
          <h3 className="text-xl font-semibold text-foreground">Performance Report</h3>
        </div>
        <div className={cn(
          'px-4 py-2 rounded-full border text-sm font-medium',
          healthStyles[report.overallHealth]
        )}>
          {healthLabels[report.overallHealth]}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Issues */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-destructive">
            <AlertCircle className="w-5 h-5" />
            <h4 className="font-semibold">Issues Found</h4>
          </div>
          <ul className="space-y-2">
            {report.issues.map((issue, i) => (
              <li key={i} className="text-sm text-muted-foreground pl-7 relative before:content-['•'] before:absolute before:left-2 before:text-destructive">
                {issue}
              </li>
            ))}
          </ul>
        </div>

        {/* Causes */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-warning">
            <CheckCircle className="w-5 h-5" />
            <h4 className="font-semibold">Possible Causes</h4>
          </div>
          <ul className="space-y-2">
            {report.causes.map((cause, i) => (
              <li key={i} className="text-sm text-muted-foreground pl-7 relative before:content-['•'] before:absolute before:left-2 before:text-warning">
                {cause}
              </li>
            ))}
          </ul>
        </div>

        {/* Suggestions */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-success">
            <Lightbulb className="w-5 h-5" />
            <h4 className="font-semibold">Optimization Suggestions</h4>
          </div>
          <ul className="space-y-2">
            {report.suggestions.map((suggestion, i) => (
              <li key={i} className="text-sm text-muted-foreground pl-7 relative before:content-['•'] before:absolute before:left-2 before:text-success">
                {suggestion}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Scaling Information */}
      <div className="mt-6 p-4 bg-muted/50 rounded-lg border border-border">
        <h4 className="font-semibold text-foreground mb-2">📈 Scaling to Production</h4>
        <p className="text-sm text-muted-foreground">
          This analysis demonstrates conceptual large-scale log processing. In production environments, 
          this approach can be scaled using technologies like:
        </p>
        <div className="flex flex-wrap gap-2 mt-3">
          {['Apache Spark', 'Apache Hadoop', 'Google BigQuery', 'AWS EMR', 'Apache Kafka'].map(tech => (
            <span key={tech} className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
