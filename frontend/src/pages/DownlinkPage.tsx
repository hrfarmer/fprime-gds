import { useFileDownloads } from '../hooks/useApi';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';

export function DownlinkPage() {
  const { data: downloads, isLoading } = useFileDownloads();

  const handleDownload = (source: string) => {
    const basename = source.split('/').pop() || source;
    window.open(`/download/files/${basename}`, '_blank');
  };

  return (
    <div className="p-6 h-full flex flex-col">
      <Card className="flex-1 flex flex-col">
        <CardHeader>
          <CardTitle>File Downlink</CardTitle>
        </CardHeader>
        <CardContent className="flex-1 overflow-auto">
          {isLoading ? (
            <div className="flex items-center justify-center h-32">
              <div className="text-muted-foreground">Loading downloads...</div>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Start Time</TableHead>
                  <TableHead>End Time</TableHead>
                  <TableHead>Source</TableHead>
                  <TableHead>Destination</TableHead>
                  <TableHead>State</TableHead>
                  <TableHead>Progress</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {downloads && downloads.length > 0 ? (
                  downloads.map((file, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-mono text-sm">{file.start}</TableCell>
                      <TableCell className="font-mono text-sm">{file.end || '-'}</TableCell>
                      <TableCell>{file.source}</TableCell>
                      <TableCell>{file.destination}</TableCell>
                      <TableCell>
                        <span
                          className={`px-2 py-1 rounded text-xs ${
                            file.state === 'FINISHED'
                              ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                              : file.state === 'TRANSMITTING'
                              ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                              : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                          }`}
                        >
                          {file.state}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                            <div
                              className="h-full bg-primary transition-all"
                              style={{ width: `${file.percent}%` }}
                            />
                          </div>
                          <span className="text-sm">{file.percent}%</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        {file.state === 'FINISHED' && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDownload(file.source)}
                          >
                            Download
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center text-muted-foreground">
                      No downloads available
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
