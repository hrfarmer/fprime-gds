import { useState } from 'react';
import { useEvents } from '../hooks/useApi';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Input } from '../components/ui/input';

export function EventsPage() {
  const [filterText, setFilterText] = useState('');
  const { data: events, isLoading } = useEvents({ start: 0, limit: 1000 });

  const filteredEvents = events?.filter((event) => {
    if (!filterText) return true;
    const searchLower = filterText.toLowerCase();
    return (
      event.template.name.toLowerCase().includes(searchLower) ||
      event.template.severity.toLowerCase().includes(searchLower) ||
      event.display_text?.toLowerCase().includes(searchLower)
    );
  });

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'FATAL':
      case 'WARNING_HI':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'WARNING_LO':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'ACTIVITY_HI':
      case 'ACTIVITY_LO':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'DIAGNOSTIC':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
      default:
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
    }
  };

  return (
    <div className="p-6 h-full flex flex-col">
      <Card className="flex-1 flex flex-col">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Events</CardTitle>
            <div className="w-64">
              <Input
                placeholder="Filter events..."
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="flex-1 overflow-auto">
          {isLoading ? (
            <div className="flex items-center justify-center h-32">
              <div className="text-muted-foreground">Loading events...</div>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Time</TableHead>
                  <TableHead>ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Severity</TableHead>
                  <TableHead>Description</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEvents && filteredEvents.length > 0 ? (
                  filteredEvents.map((event, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-mono text-sm">{event.time}</TableCell>
                      <TableCell>{event.template.id}</TableCell>
                      <TableCell className="font-medium">{event.template.name}</TableCell>
                      <TableCell>
                        <span
                          className={`px-2 py-1 rounded text-xs font-medium ${getSeverityColor(
                            event.template.severity
                          )}`}
                        >
                          {event.template.severity}
                        </span>
                      </TableCell>
                      <TableCell>{event.display_text || event.template.description}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center text-muted-foreground">
                      No events found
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
