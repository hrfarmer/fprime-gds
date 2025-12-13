import { useState } from 'react';
import { useLogList, useLogFile } from '../hooks/useApi';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';

export function LogsPage() {
  const { data: logList, isLoading: isLoadingList } = useLogList();
  const [selectedLog, setSelectedLog] = useState<string | null>(null);
  const { data: logContent, isLoading: isLoadingContent } = useLogFile(selectedLog);

  return (
    <div className="p-6 h-full flex flex-col gap-6">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1 overflow-hidden">
        {/* Log File List */}
        <Card className="lg:col-span-1 flex flex-col">
          <CardHeader>
            <CardTitle>Available Logs</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 overflow-auto">
            {isLoadingList ? (
              <div className="text-muted-foreground">Loading logs...</div>
            ) : logList && logList.length > 0 ? (
              <div className="space-y-2">
                {logList.map((log) => (
                  <Button
                    key={log.name}
                    variant={selectedLog === log.name ? 'default' : 'outline'}
                    className="w-full justify-start text-left"
                    onClick={() => setSelectedLog(log.name)}
                  >
                    <div className="flex flex-col items-start overflow-hidden">
                      <div className="font-medium truncate w-full">{log.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {(log.size / 1024).toFixed(2)} KB
                      </div>
                    </div>
                  </Button>
                ))}
              </div>
            ) : (
              <div className="text-muted-foreground">No logs available</div>
            )}
          </CardContent>
        </Card>

        {/* Log Content */}
        <Card className="lg:col-span-3 flex flex-col">
          <CardHeader>
            <CardTitle>{selectedLog ? selectedLog : 'Select a log file'}</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 overflow-auto">
            {isLoadingContent ? (
              <div className="text-muted-foreground">Loading log content...</div>
            ) : selectedLog && logContent ? (
              <pre className="text-xs font-mono bg-muted p-4 rounded-md overflow-auto whitespace-pre-wrap">
                {logContent}
              </pre>
            ) : (
              <div className="text-muted-foreground text-center py-12">
                Select a log file from the list to view its contents
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
