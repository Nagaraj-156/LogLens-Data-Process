import { MonitoringPlatform } from '@/types/logData';
import { Monitor, Check, X, ExternalLink, BarChart3, Cloud, Activity } from 'lucide-react';

const platforms: MonitoringPlatform[] = [
  {
    name: 'AWS CloudWatch',
    provider: 'Amazon Web Services',
    strengths: [
      'Native AWS integration',
      'Automatic metric collection',
      'Log Insights query language',
      'Container & Lambda monitoring',
    ],
    weaknesses: [
      'Complex pricing model',
      'Limited cross-cloud support',
      'Steep learning curve for advanced features',
    ],
    scalability: 'Very High',
    integrations: ['EC2', 'Lambda', 'ECS', 'RDS', 'S3', 'SNS', 'SQS'],
    pricing: 'Pay-per-use (metrics, logs, dashboards)',
    bestFor: 'AWS-native workloads and serverless applications',
  },
  {
    name: 'Azure Monitor',
    provider: 'Microsoft Azure',
    strengths: [
      'Deep Azure ecosystem integration',
      'Application Insights for APM',
      'KQL query language',
      'Workbooks for visualization',
    ],
    weaknesses: [
      'Best suited for Azure environments',
      'Can be expensive at scale',
      'Complex configuration options',
    ],
    scalability: 'Very High',
    integrations: ['Azure VMs', 'AKS', 'Functions', 'SQL Database', 'Cosmos DB', 'Event Hub'],
    pricing: 'Tiered pricing based on data ingestion',
    bestFor: 'Microsoft Azure workloads and hybrid cloud',
  },
  {
    name: 'Prometheus + Grafana',
    provider: 'Open Source (CNCF)',
    strengths: [
      'Free and open source',
      'Excellent Kubernetes integration',
      'Powerful PromQL query language',
      'Huge community and ecosystem',
    ],
    weaknesses: [
      'Requires self-hosting infrastructure',
      'No built-in long-term storage',
      'Manual setup and maintenance',
    ],
    scalability: 'High',
    integrations: ['Kubernetes', 'Docker', 'Node Exporter', 'Custom exporters', 'AlertManager'],
    pricing: 'Free (self-hosted) or managed service fees',
    bestFor: 'Cloud-native and Kubernetes environments',
  },
];

const ScalabilityBadge = ({ level }: { level: string }) => {
  const colors = {
    'Low': 'bg-destructive/10 text-destructive',
    'Medium': 'bg-warning/10 text-warning',
    'High': 'bg-success/10 text-success',
    'Very High': 'bg-primary/10 text-primary',
  };
  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium ${colors[level as keyof typeof colors]}`}>
      {level}
    </span>
  );
};

export const MonitoringComparison = () => {
  return (
    <div className="bg-card rounded-xl border border-border p-6 space-y-6">
      <div className="flex items-center gap-3">
        <Monitor className="w-6 h-6 text-primary" />
        <h3 className="text-xl font-semibold text-foreground">Monitoring Platform Evaluation</h3>
      </div>

      <p className="text-muted-foreground">
        Compare leading cloud monitoring platforms for large-scale infrastructure observability.
      </p>

      {/* Platform Cards */}
      <div className="grid lg:grid-cols-3 gap-6">
        {platforms.map((platform) => (
          <div 
            key={platform.name}
            className="bg-muted/30 rounded-lg border border-border overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 bg-muted/50 border-b border-border">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-foreground">{platform.name}</h4>
                <ScalabilityBadge level={platform.scalability} />
              </div>
              <p className="text-sm text-muted-foreground">{platform.provider}</p>
            </div>

            {/* Dashboard Placeholder */}
            <div className="p-4 border-b border-border">
              <div className="aspect-video bg-gradient-to-br from-muted/50 to-muted rounded-lg flex items-center justify-center border border-border">
                <div className="text-center">
                  {platform.name === 'AWS CloudWatch' && <Cloud className="w-12 h-12 text-warning mx-auto mb-2" />}
                  {platform.name === 'Azure Monitor' && <BarChart3 className="w-12 h-12 text-info mx-auto mb-2" />}
                  {platform.name === 'Prometheus + Grafana' && <Activity className="w-12 h-12 text-success mx-auto mb-2" />}
                  <p className="text-xs text-muted-foreground">Dashboard Preview</p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-4 space-y-4">
              {/* Strengths */}
              <div>
                <h5 className="text-sm font-medium text-success mb-2 flex items-center gap-1">
                  <Check className="w-4 h-4" /> Strengths
                </h5>
                <ul className="space-y-1">
                  {platform.strengths.map((strength, i) => (
                    <li key={i} className="text-xs text-muted-foreground flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-success mt-1.5 flex-shrink-0" />
                      {strength}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Weaknesses */}
              <div>
                <h5 className="text-sm font-medium text-destructive mb-2 flex items-center gap-1">
                  <X className="w-4 h-4" /> Weaknesses
                </h5>
                <ul className="space-y-1">
                  {platform.weaknesses.map((weakness, i) => (
                    <li key={i} className="text-xs text-muted-foreground flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-destructive mt-1.5 flex-shrink-0" />
                      {weakness}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Integrations */}
              <div>
                <h5 className="text-sm font-medium text-foreground mb-2">Integrations</h5>
                <div className="flex flex-wrap gap-1">
                  {platform.integrations.slice(0, 5).map((integration, i) => (
                    <span key={i} className="px-2 py-0.5 bg-muted rounded text-xs text-muted-foreground">
                      {integration}
                    </span>
                  ))}
                  {platform.integrations.length > 5 && (
                    <span className="px-2 py-0.5 bg-primary/10 rounded text-xs text-primary">
                      +{platform.integrations.length - 5} more
                    </span>
                  )}
                </div>
              </div>

              {/* Best For */}
              <div className="pt-3 border-t border-border">
                <p className="text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">Best for:</span> {platform.bestFor}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Comparison Table Summary */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 font-medium text-foreground">Feature</th>
              <th className="text-center py-3 px-4 font-medium text-foreground">CloudWatch</th>
              <th className="text-center py-3 px-4 font-medium text-foreground">Azure Monitor</th>
              <th className="text-center py-3 px-4 font-medium text-foreground">Prometheus</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-border">
              <td className="py-3 px-4 text-muted-foreground">Open Source</td>
              <td className="py-3 px-4 text-center"><X className="w-4 h-4 text-destructive mx-auto" /></td>
              <td className="py-3 px-4 text-center"><X className="w-4 h-4 text-destructive mx-auto" /></td>
              <td className="py-3 px-4 text-center"><Check className="w-4 h-4 text-success mx-auto" /></td>
            </tr>
            <tr className="border-b border-border">
              <td className="py-3 px-4 text-muted-foreground">Managed Service</td>
              <td className="py-3 px-4 text-center"><Check className="w-4 h-4 text-success mx-auto" /></td>
              <td className="py-3 px-4 text-center"><Check className="w-4 h-4 text-success mx-auto" /></td>
              <td className="py-3 px-4 text-center text-muted-foreground text-xs">Optional</td>
            </tr>
            <tr className="border-b border-border">
              <td className="py-3 px-4 text-muted-foreground">Multi-Cloud Support</td>
              <td className="py-3 px-4 text-center text-muted-foreground text-xs">Limited</td>
              <td className="py-3 px-4 text-center text-muted-foreground text-xs">Limited</td>
              <td className="py-3 px-4 text-center"><Check className="w-4 h-4 text-success mx-auto" /></td>
            </tr>
            <tr>
              <td className="py-3 px-4 text-muted-foreground">Kubernetes Native</td>
              <td className="py-3 px-4 text-center text-muted-foreground text-xs">Via addon</td>
              <td className="py-3 px-4 text-center text-muted-foreground text-xs">Via addon</td>
              <td className="py-3 px-4 text-center"><Check className="w-4 h-4 text-success mx-auto" /></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
