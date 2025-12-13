import { useState } from 'react';
import { useChannels } from '../hooks/useApi';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Input } from '../components/ui/input';

export function ChannelsPage() {
  const [filterText, setFilterText] = useState('');
  const { data: channels, isLoading } = useChannels({ start: 0, limit: 1000 });

  const filteredChannels = channels?.filter((channel) => {
    if (!filterText) return true;
    const searchLower = filterText.toLowerCase();
    return (
      channel.name?.toLowerCase().includes(searchLower) ||
      channel.display_text?.toLowerCase().includes(searchLower)
    );
  });

  return (
    <div className="p-6 h-full flex flex-col">
      <Card className="flex-1 flex flex-col">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Channels</CardTitle>
            <div className="w-64">
              <Input
                placeholder="Filter channels..."
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="flex-1 overflow-auto">
          {isLoading ? (
            <div className="flex items-center justify-center h-32">
              <div className="text-muted-foreground">Loading channels...</div>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Time</TableHead>
                  <TableHead>ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Value</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredChannels && filteredChannels.length > 0 ? (
                  filteredChannels.map((channel, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-mono text-sm">{channel.time}</TableCell>
                      <TableCell>{channel.id}</TableCell>
                      <TableCell className="font-medium">{channel.name}</TableCell>
                      <TableCell className="font-mono">
                        {channel.display_text || '-'}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center text-muted-foreground">
                      No channels found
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
