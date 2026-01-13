import { useState, useEffect } from 'react';
import { Globe, Database, ArrowLeftRight, Shield, AlertTriangle, Check } from 'lucide-react';
import { Datacenter, ConsistencyModel } from '@/types/logData';

const initialDatacenters: Datacenter[] = [
  { id: 'us-east', name: 'US East', region: 'Virginia', status: 'active', latency: 12, replicationLag: 0, servers: 3500 },
  { id: 'us-west', name: 'US West', region: 'Oregon', status: 'active', latency: 45, replicationLag: 15, servers: 2800 },
  { id: 'eu-west', name: 'EU West', region: 'Ireland', status: 'active', latency: 85, replicationLag: 35, servers: 2200 },
  { id: 'ap-south', name: 'Asia Pacific', region: 'Singapore', status: 'standby', latency: 120, replicationLag: 80, servers: 1500 },
];

const consistencyModels: ConsistencyModel[] = [
  {
    name: 'Strong Consistency',
    description: 'All reads reflect the most recent write. Every node sees the same data at the same time.',
    tradeoffs: ['Higher latency', 'Reduced availability during partitions', 'Synchronous replication required'],
    useCase: 'Financial transactions, inventory management, critical configurations',
  },
  {
    name: 'Eventual Consistency',
    description: 'Data will eventually be consistent across all nodes, but reads may return stale data temporarily.',
    tradeoffs: ['Better availability', 'Lower latency', 'Potential for temporary inconsistencies'],
    useCase: 'Social media feeds, analytics, caching layers, log aggregation',
  },
  {
    name: 'Causal Consistency',
    description: 'Operations that are causally related are seen in the same order by all nodes.',
    tradeoffs: ['Balance of consistency and performance', 'Complex implementation', 'Session-based ordering'],
    useCase: 'Comment threads, collaborative editing, messaging systems',
  },
];

export const DatacenterArchitecture = () => {
  const [datacenters, setDatacenters] = useState<Datacenter[]>(initialDatacenters);
  const [selectedModel, setSelectedModel] = useState<string>('Eventual Consistency');

  // Simulate real-time datacenter metrics
  useEffect(() => {
    const interval = setInterval(() => {
      setDatacenters(prev => prev.map(dc => ({
        ...dc,
        latency: Math.max(5, dc.latency + (Math.random() - 0.5) * 10),
        replicationLag: Math.max(0, dc.replicationLag + (Math.random() - 0.5) * 5),
      })));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-success';
      case 'standby': return 'bg-warning';
      case 'failover': return 'bg-destructive';
      default: return 'bg-muted';
    }
  };

  const totalServers = datacenters.reduce((sum, dc) => sum + dc.servers, 0);

  return (
    <div className="bg-card rounded-xl border border-border p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Globe className="w-6 h-6 text-primary" />
          <h3 className="text-xl font-semibold text-foreground">Distributed Datacenter Architecture</h3>
        </div>
        <span className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full">
          {totalServers.toLocaleString()} Total Servers
        </span>
      </div>

      {/* Global Architecture Diagram */}
      <div className="bg-muted/30 rounded-lg p-6 border border-border">
        <h4 className="font-semibold text-foreground mb-4">🌍 Multi-Region Topology</h4>
        
        <div className="relative">
          {/* World Map Placeholder */}
          <div className="aspect-[2/1] bg-gradient-to-br from-primary/5 via-muted/30 to-info/5 rounded-lg border border-border flex items-center justify-center overflow-hidden">
            <div className="grid grid-cols-4 gap-8 p-8 w-full">
              {datacenters.map((dc, index) => (
                <div 
                  key={dc.id}
                  className="flex flex-col items-center gap-2"
                >
                  <div className={`relative p-4 bg-card rounded-lg border-2 ${
                    dc.status === 'active' ? 'border-success' : 'border-warning'
                  } shadow-lg`}>
                    <Database className={`w-8 h-8 ${
                      dc.status === 'active' ? 'text-success' : 'text-warning'
                    }`} />
                    <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full ${getStatusColor(dc.status)} animate-pulse`} />
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-medium text-foreground">{dc.name}</p>
                    <p className="text-xs text-muted-foreground">{dc.region}</p>
                  </div>
                  {index < datacenters.length - 1 && (
                    <ArrowLeftRight className="absolute text-muted-foreground/30 w-6 h-6" style={{ left: `${(index + 1) * 25}%`, top: '50%' }} />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Replication Flow */}
        <div className="mt-4 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-success" />
            Primary (Write)
          </span>
          <ArrowLeftRight className="w-4 h-4" />
          <span className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-warning" />
            Replica (Read)
          </span>
        </div>
      </div>

      {/* Datacenter Status */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {datacenters.map(dc => (
          <div 
            key={dc.id}
            className="p-4 bg-muted/30 rounded-lg border border-border"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${getStatusColor(dc.status)}`} />
                <span className="font-medium text-foreground">{dc.name}</span>
              </div>
              <span className="text-xs text-muted-foreground capitalize">{dc.status}</span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Latency</span>
                <span className={dc.latency > 100 ? 'text-warning' : 'text-foreground'}>
                  {dc.latency.toFixed(0)}ms
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Rep. Lag</span>
                <span className={dc.replicationLag > 50 ? 'text-warning' : 'text-foreground'}>
                  {dc.replicationLag.toFixed(0)}ms
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Servers</span>
                <span className="text-foreground">{dc.servers.toLocaleString()}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Consistency Models */}
      <div>
        <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-primary" />
          Consistency Models Comparison
        </h4>
        
        <div className="grid md:grid-cols-3 gap-4">
          {consistencyModels.map(model => (
            <div 
              key={model.name}
              className={`p-4 rounded-lg border cursor-pointer transition-all ${
                selectedModel === model.name 
                  ? 'bg-primary/10 border-primary' 
                  : 'bg-muted/30 border-border hover:border-primary/50'
              }`}
              onClick={() => setSelectedModel(model.name)}
            >
              <div className="flex items-center justify-between mb-2">
                <h5 className="font-medium text-foreground">{model.name}</h5>
                {selectedModel === model.name && (
                  <Check className="w-4 h-4 text-primary" />
                )}
              </div>
              <p className="text-xs text-muted-foreground mb-3">{model.description}</p>
              
              <div className="space-y-2">
                <div>
                  <p className="text-xs font-medium text-warning mb-1 flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" /> Trade-offs
                  </p>
                  <ul className="space-y-0.5">
                    {model.tradeoffs.slice(0, 2).map((t, i) => (
                      <li key={i} className="text-xs text-muted-foreground">• {t}</li>
                    ))}
                  </ul>
                </div>
                <div className="pt-2 border-t border-border">
                  <p className="text-xs">
                    <span className="font-medium text-foreground">Use case:</span>{' '}
                    <span className="text-muted-foreground">{model.useCase}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Failover & Redundancy Info */}
      <div className="bg-muted/30 rounded-lg p-4 border border-border">
        <h4 className="font-semibold text-foreground mb-2">🔄 Failover & Redundancy</h4>
        <div className="grid md:grid-cols-2 gap-4 text-sm text-muted-foreground">
          <div>
            <h5 className="font-medium text-foreground mb-1">Automatic Failover</h5>
            <ul className="space-y-1">
              <li>• Health checks every 10 seconds</li>
              <li>• Automatic DNS failover within 30s</li>
              <li>• Traffic rerouting to nearest healthy region</li>
            </ul>
          </div>
          <div>
            <h5 className="font-medium text-foreground mb-1">Data Redundancy</h5>
            <ul className="space-y-1">
              <li>• 3x replication factor per region</li>
              <li>• Cross-region async replication</li>
              <li>• Point-in-time recovery (PITR)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
