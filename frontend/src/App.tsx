import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { Layout } from './components/Layout';
import { CommandingPage } from './pages/CommandingPage';
import { ChannelsPage } from './pages/ChannelsPage';
import { EventsPage } from './pages/EventsPage';
import { UplinkPage } from './pages/UplinkPage';
import { DownlinkPage } from './pages/DownlinkPage';
import { LogsPage } from './pages/LogsPage';
import { DashboardPage } from './pages/DashboardPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<DashboardPage />} />
            <Route path="commanding" element={<CommandingPage />} />
            <Route path="channels" element={<ChannelsPage />} />
            <Route path="events" element={<EventsPage />} />
            <Route path="uplink" element={<UplinkPage />} />
            <Route path="downlink" element={<DownlinkPage />} />
            <Route path="logs" element={<LogsPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}

export default App;
