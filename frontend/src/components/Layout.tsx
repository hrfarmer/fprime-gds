import { Outlet, NavLink } from 'react-router-dom';
import { useStats } from '../hooks/useApi';
import { cn } from '../lib/utils';

const navItems = [
  { name: 'Dashboard', path: '/' },
  { name: 'Commanding', path: '/commanding' },
  { name: 'Channels', path: '/channels' },
  { name: 'Events', path: '/events' },
  { name: 'Uplink', path: '/uplink' },
  { name: 'Downlink', path: '/downlink' },
  { name: 'Logs', path: '/logs' },
];

export function Layout() {
  const { data: stats } = useStats();

  return (
    <div className="flex flex-col h-full">
      {/* Navigation Bar */}
      <nav className="bg-secondary border-b">
        <div className="flex items-center justify-between px-4 py-2">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded flex items-center justify-center text-primary-foreground font-bold">
                F'
              </div>
              <span className="font-semibold text-lg">F Prime GDS</span>
            </div>

            <div className="flex gap-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    cn(
                      'px-3 py-2 rounded-md text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-background text-foreground shadow-sm'
                        : 'text-muted-foreground hover:bg-background/50 hover:text-foreground'
                    )
                  }
                >
                  {item.name}
                </NavLink>
              ))}
            </div>
          </div>

          {/* Stats Display */}
          <div className="flex items-center gap-2">
            {stats && (
              <>
                <div className="px-3 py-1 bg-blue-100 dark:bg-blue-900 rounded text-sm">
                  Commands: {stats.commands || 0}
                </div>
                <div className="px-3 py-1 bg-green-100 dark:bg-green-900 rounded text-sm">
                  Channels: {stats.channels || 0}
                </div>
                <div className="px-3 py-1 bg-yellow-100 dark:bg-yellow-900 rounded text-sm">
                  Events: {stats.events || 0}
                </div>
              </>
            )}
            <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" title="Connected" />
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
