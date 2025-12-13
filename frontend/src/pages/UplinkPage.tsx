import { useState, useRef } from 'react';
import { useUploadFiles, useUploadDestination } from '../hooks/useApi';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';

export function UplinkPage() {
  const { data: defaultDestination } = useUploadDestination();
  const uploadFiles = useUploadFiles();

  const [destination, setDestination] = useState('');
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [uploadedFiles, setUploadedFiles] = useState<any[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setSelectedFiles(Array.from(e.target.files));
    }
  };

  const handleUpload = async () => {
    if (selectedFiles.length === 0) {
      alert('Please select files to upload');
      return;
    }

    const dest = destination || defaultDestination?.destination || '/';

    try {
      const result = await uploadFiles.mutateAsync({
        files: selectedFiles,
        destination: dest,
      });
      setUploadedFiles([...uploadedFiles, ...result]);
      setSelectedFiles([]);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      alert('Files uploaded successfully!');
    } catch (error) {
      alert(`Upload failed: ${error}`);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>File Uplink</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Destination Folder</label>
              <Input
                placeholder={defaultDestination?.destination || '/'}
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Select Files</label>
              <Input
                type="file"
                multiple
                ref={fileInputRef}
                onChange={handleFileSelect}
              />
            </div>

            <div className="flex items-end">
              <Button
                onClick={handleUpload}
                disabled={uploadFiles.isPending || selectedFiles.length === 0}
                className="w-full"
              >
                {uploadFiles.isPending ? 'Uploading...' : 'Upload Files'}
              </Button>
            </div>
          </div>

          {selectedFiles.length > 0 && (
            <div className="p-3 bg-muted rounded-md">
              <div className="text-sm font-medium mb-2">Selected Files:</div>
              <div className="space-y-1">
                {selectedFiles.map((file, idx) => (
                  <div key={idx} className="text-sm">
                    {file.name} ({(file.size / 1024).toFixed(2)} KB)
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Upload History</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Start Time</TableHead>
                <TableHead>Source</TableHead>
                <TableHead>Destination</TableHead>
                <TableHead>State</TableHead>
                <TableHead>Progress</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {uploadedFiles.length > 0 ? (
                uploadedFiles.map((file, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="font-mono text-sm">{file.start}</TableCell>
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
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-muted-foreground">
                    No uploads yet
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
