import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { useStats, useCommands, useEvents } from '../hooks/useApi';

export function DashboardPage() {
  const { data: stats } = useStats();
  const { data: recentCommands } = useCommands({ start: 0, limit: 5 });
  const { data: recentEvents } = useEvents({ start: 0, limit: 5 });

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">F Prime GDS Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Total Commands</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-blue-600 dark:text-blue-400">
              {stats?.commands || 0}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Total Channels</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-green-600 dark:text-green-400">
              {stats?.channels || 0}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Total Events</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-yellow-600 dark:text-yellow-400">
              {stats?.events || 0}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Commands</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {recentCommands && recentCommands.length > 0 ? (
                recentCommands.map((cmd, idx) => (
                  <div key={idx} className="text-sm border-b pb-2 last:border-b-0">
                    <div className="font-medium">{cmd.template.mnemonic}</div>
                    <div className="text-muted-foreground text-xs">{cmd.time}</div>
                  </div>
                ))
              ) : (
                <div className="text-muted-foreground text-sm">No commands yet</div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Events</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {recentEvents && recentEvents.length > 0 ? (
                recentEvents.map((evt, idx) => (
                  <div key={idx} className="text-sm border-b pb-2 last:border-b-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2 py-0.5 rounded text-xs ${
                          evt.template.severity === 'FATAL' || evt.template.severity === 'WARNING_HI'
                            ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                            : evt.template.severity === 'WARNING_LO'
                            ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                            : 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                        }`}
                      >
                        {evt.template.severity}
                      </span>
                      <span className="font-medium">{evt.template.name}</span>
                    </div>
                    <div className="text-muted-foreground text-xs mt-1">{evt.time}</div>
                  </div>
                ))
              ) : (
                <div className="text-muted-foreground text-sm">No events yet</div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* System Status */}
      <Card>
        <CardHeader>
          <CardTitle>System Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-green-500" />
            <span className="text-sm font-medium">Connected and receiving data</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
