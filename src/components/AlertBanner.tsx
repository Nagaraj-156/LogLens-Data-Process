import { AlertTriangle, XCircle, AlertCircle } from 'lucide-react';
import { Bottleneck } from '@/types/logData';
import { cn } from '@/lib/utils';

interface AlertBannerProps {
  bottlenecks: Bottleneck[];
}

const getIcon = (type: Bottleneck['type'], severity: Bottleneck['severity']) => {
  if (severity === 'critical') {
    return <XCircle className="w-5 h-5 flex-shrink-0" />;
  }
  if (type === 'latency') {
    return <AlertCircle className="w-5 h-5 flex-shrink-0" />;
  }
  return <AlertTriangle className="w-5 h-5 flex-shrink-0" />;
};

export const AlertBanner = ({ bottlenecks }: AlertBannerProps) => {
  if (bottlenecks.length === 0) return null;

  const criticalCount = bottlenecks.filter(b => b.severity === 'critical').length;
  const warningCount = bottlenecks.filter(b => b.severity === 'warning').length;

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-4 mb-4">
        <h3 className="text-lg font-semibold text-foreground">Bottleneck Alerts</h3>
        <div className="flex gap-2">
          {criticalCount > 0 && (
            <span className="px-2 py-1 text-xs font-medium bg-destructive/10 text-destructive rounded-full">
              {criticalCount} Critical
            </span>
          )}
          {warningCount > 0 && (
            <span className="px-2 py-1 text-xs font-medium bg-warning/10 text-warning rounded-full">
              {warningCount} Warning
            </span>
          )}
        </div>
      </div>
      
      <div className="grid gap-2 max-h-64 overflow-y-auto">
        {bottlenecks.map((bottleneck, index) => (
          <div
            key={index}
            className={cn(
              'alert-banner',
              bottleneck.severity === 'critical' ? 'alert-banner-error' : 'alert-banner-warning'
            )}
          >
            {getIcon(bottleneck.type, bottleneck.severity)}
            <span className="flex-1">{bottleneck.message}</span>
            {bottleneck.timestamp && (
              <span className="text-xs opacity-70">
                {new Date(bottleneck.timestamp).toLocaleTimeString()}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
