import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../api/client';

// Polling interval for real-time updates (in milliseconds)
const POLLING_INTERVAL = 1000;

// Initialize session on app load
export function useInitSession() {
  return useQuery({
    queryKey: ['session'],
    queryFn: () => apiClient.initSession(),
    staleTime: Infinity,
    retry: 3,
  });
}

export function useCommandDictionary() {
  return useQuery({
    queryKey: ['commandDictionary'],
    queryFn: () => apiClient.getCommandDictionary(),
    staleTime: Infinity, // Dictionary doesn't change
  });
}

export function useEventDictionary() {
  return useQuery({
    queryKey: ['eventDictionary'],
    queryFn: () => apiClient.getEventDictionary(),
    staleTime: Infinity,
  });
}

export function useChannelDictionary() {
  return useQuery({
    queryKey: ['channelDictionary'],
    queryFn: () => apiClient.getChannelDictionary(),
    staleTime: Infinity,
  });
}

export function useCommands(params?: { start?: number; limit?: number }) {
  // Ensure session is initialized before fetching
  const { data: session } = useInitSession();
  const queryClient = useQueryClient();

  return useQuery({
    queryKey: ['commands', params],
    queryFn: async () => {
      const newCommands = await apiClient.getCommands(params);
      // Get existing commands from cache
      const existingCommands = queryClient.getQueryData<any[]>(['commands', params]) || [];
      // Prepend new commands to existing ones (newest first)
      return [...newCommands, ...existingCommands];
    },
    refetchInterval: POLLING_INTERVAL,
    enabled: !!session, // Only fetch when session is ready
    initialData: [],
  });
}

export function useSendCommand() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ command, args }: { command: string; args: Record<string, any> }) =>
      apiClient.sendCommand(command, args),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['commands'] });
    },
  });
}

export function useEvents(params?: { start?: number; limit?: number }) {
  const { data: session } = useInitSession();
  const queryClient = useQueryClient();

  return useQuery({
    queryKey: ['events', params],
    queryFn: async () => {
      const newEvents = await apiClient.getEvents(params);
      // Get existing events from cache
      const existingEvents = queryClient.getQueryData<any[]>(['events', params]) || [];
      // Prepend new events to existing ones (newest first)
      return [...newEvents, ...existingEvents];
    },
    refetchInterval: POLLING_INTERVAL,
    enabled: !!session,
    initialData: [],
  });
}

export function useChannels(params?: { start?: number; limit?: number }) {
  const { data: session } = useInitSession();
  const queryClient = useQueryClient();

  return useQuery({
    queryKey: ['channels', params],
    queryFn: async () => {
      const newChannels = await apiClient.getChannels(params);
      // Get existing channels from cache
      const existingChannels = queryClient.getQueryData<any[]>(['channels', params]) || [];
      // Prepend new channels to existing ones (newest first)
      return [...newChannels, ...existingChannels];
    },
    refetchInterval: POLLING_INTERVAL,
    enabled: !!session,
    initialData: [],
  });
}

export function useStats() {
  return useQuery({
    queryKey: ['stats'],
    queryFn: () => apiClient.getStats(),
    refetchInterval: POLLING_INTERVAL,
  });
}

export function useUploadDestination() {
  return useQuery({
    queryKey: ['uploadDestination'],
    queryFn: () => apiClient.getUploadDestination(),
  });
}

export function useUploadFiles() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ files, destination }: { files: File[]; destination: string }) =>
      apiClient.uploadFiles(files, destination),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['fileDownloads'] });
    },
  });
}

export function useFileDownloads(source?: string) {
  return useQuery({
    queryKey: ['fileDownloads', source],
    queryFn: () => apiClient.getFileDownloads(source),
    refetchInterval: POLLING_INTERVAL,
  });
}

export function useLogList() {
  return useQuery({
    queryKey: ['logList'],
    queryFn: () => apiClient.getLogList(),
  });
}

export function useLogFile(name: string | null) {
  return useQuery({
    queryKey: ['logFile', name],
    queryFn: () => apiClient.getLogFile(name!),
    enabled: !!name,
  });
}

export function useSession() {
  return useQuery({
    queryKey: ['session'],
    queryFn: () => apiClient.getSession(),
    staleTime: Infinity,
  });
}

export function useCompileSequence() {
  return useMutation({
    mutationFn: (data: any) => apiClient.compileSequence(data),
  });
}
