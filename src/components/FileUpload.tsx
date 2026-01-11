import { useState, useCallback } from 'react';
import { Upload, FileText, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { sampleCSVContent } from '@/lib/sampleLogData';
import Papa from 'papaparse';
import { LogEntry } from '@/types/logData';
import { cn } from '@/lib/utils';

interface FileUploadProps {
  onDataLoaded: (data: LogEntry[]) => void;
}

export const FileUpload = ({ onDataLoaded }: FileUploadProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const parseCSV = (content: string): LogEntry[] => {
    const result = Papa.parse(content, { 
      header: true, 
      skipEmptyLines: true,
      transformHeader: (header) => header.trim(),
    });
    
    return result.data.map((row: any) => ({
      timestamp: row.timestamp || row.Timestamp,
      serverName: row.serverName || row['Server Name'] || row.server_name,
      responseTime: parseFloat(row.responseTime || row['Response Time (ms)'] || row.response_time) || 0,
      cpuUsage: parseFloat(row.cpuUsage || row['CPU Usage (%)'] || row.cpu_usage) || 0,
      memoryUsage: parseFloat(row.memoryUsage || row['Memory Usage (%)'] || row.memory_usage) || 0,
      errorCode: parseInt(row.errorCode || row['Error Code'] || row.error_code) || 200,
    }));
  };

  const parseJSON = (content: string): LogEntry[] => {
    const data = JSON.parse(content);
    const logs = Array.isArray(data) ? data : data.logs || data.data || [];
    
    return logs.map((row: any) => ({
      timestamp: row.timestamp || row.Timestamp,
      serverName: row.serverName || row.server_name,
      responseTime: parseFloat(row.responseTime || row.response_time) || 0,
      cpuUsage: parseFloat(row.cpuUsage || row.cpu_usage) || 0,
      memoryUsage: parseFloat(row.memoryUsage || row.memory_usage) || 0,
      errorCode: parseInt(row.errorCode || row.error_code) || 200,
    }));
  };

  const handleFile = useCallback((file: File) => {
    setError(null);
    setFileName(file.name);
    
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        let data: LogEntry[];
        
        if (file.name.endsWith('.csv')) {
          data = parseCSV(content);
        } else if (file.name.endsWith('.json')) {
          data = parseJSON(content);
        } else {
          throw new Error('Unsupported file format. Please upload CSV or JSON files.');
        }
        
        if (data.length === 0) {
          throw new Error('No valid log entries found in the file.');
        }
        
        onDataLoaded(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to parse file');
        setFileName(null);
      }
    };
    reader.readAsText(file);
  }, [onDataLoaded]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const downloadSample = () => {
    const blob = new Blob([sampleCSVContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sample_logs.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div
        className={cn('upload-zone', isDragging && 'drag-active')}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => document.getElementById('file-input')?.click()}
      >
        <input
          id="file-input"
          type="file"
          accept=".csv,.json"
          onChange={handleFileInput}
          className="hidden"
        />
        
        <div className="flex flex-col items-center gap-4">
          <div className="p-4 rounded-full bg-primary/10">
            <Upload className="w-8 h-8 text-primary" />
          </div>
          <div>
            <p className="text-lg font-medium text-foreground">
              {fileName ? fileName : 'Drop your log file here'}
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Supports CSV and JSON formats
            </p>
          </div>
        </div>
      </div>

      {error && (
        <div className="p-3 bg-destructive/10 text-destructive text-sm rounded-lg">
          {error}
        </div>
      )}

      <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg">
        <div className="flex items-center gap-3">
          <FileText className="w-5 h-5 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">Need a sample file?</span>
        </div>
        <Button variant="outline" size="sm" onClick={downloadSample}>
          <Download className="w-4 h-4 mr-2" />
          Download Sample CSV
        </Button>
      </div>

      <div className="p-4 bg-muted/50 rounded-lg">
        <h4 className="text-sm font-medium text-foreground mb-2">Expected Log Fields:</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-xs text-muted-foreground font-mono">
          <span>• Timestamp</span>
          <span>• Server Name</span>
          <span>• Response Time (ms)</span>
          <span>• CPU Usage (%)</span>
          <span>• Memory Usage (%)</span>
          <span>• Error Code (200, 404, 500)</span>
        </div>
      </div>
    </div>
  );
};
