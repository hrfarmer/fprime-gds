import type { Command, Event, Channel, FileTransfer, Dictionary, Stats, LogFile, SessionInfo, ApiError } from '../types';

const API_BASE = '';  // Same origin as the React app will be served from Flask

class ApiClient {
  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      const error: ApiError = await response.json().catch(() => ({
        errors: [{ message: response.statusText, type: 'NetworkError' }],
      }));
      throw new Error(error.errors[0]?.message || 'Request failed');
    }

    return response.json();
  }

  // Dictionary endpoints
  async getCommandDictionary(): Promise<Dictionary> {
    return this.request('/dictionary/commands');
  }

  async getEventDictionary(): Promise<Dictionary> {
    return this.request('/dictionary/events');
  }

  async getChannelDictionary(): Promise<Dictionary> {
    return this.request('/dictionary/channels');
  }

  // History endpoints
  async getCommands(params?: { start?: number; limit?: number }): Promise<Command[]> {
    const queryParams = new URLSearchParams();
    if (params?.start !== undefined) queryParams.append('start', params.start.toString());
    if (params?.limit !== undefined) queryParams.append('limit', params.limit.toString());

    const query = queryParams.toString();
    return this.request(`/commands${query ? `?${query}` : ''}`);
  }

  async sendCommand(command: string, args: Record<string, any> = {}): Promise<any> {
    return this.request(`/commands/${command}`, {
      method: 'POST',
      body: JSON.stringify({ arguments: args }),
    });
  }

  async getEvents(params?: { start?: number; limit?: number }): Promise<Event[]> {
    const queryParams = new URLSearchParams();
    if (params?.start !== undefined) queryParams.append('start', params.start.toString());
    if (params?.limit !== undefined) queryParams.append('limit', params.limit.toString());

    const query = queryParams.toString();
    return this.request(`/events${query ? `?${query}` : ''}`);
  }

  async getChannels(params?: { start?: number; limit?: number }): Promise<Channel[]> {
    const queryParams = new URLSearchParams();
    if (params?.start !== undefined) queryParams.append('start', params.start.toString());
    if (params?.limit !== undefined) queryParams.append('limit', params.limit.toString());

    const query = queryParams.toString();
    return this.request(`/channels${query ? `?${query}` : ''}`);
  }

  // File transfer endpoints
  async getUploadDestination(): Promise<{ destination: string }> {
    return this.request('/upload/destination');
  }

  async uploadFiles(files: File[], destination: string): Promise<FileTransfer[]> {
    const formData = new FormData();
    files.forEach(file => formData.append('files', file));
    formData.append('destination', destination);

    const response = await fetch(`${API_BASE}/upload/files`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Upload failed');
    }

    return response.json();
  }

  async getFileDownloads(source?: string): Promise<FileTransfer[]> {
    return this.request(`/download/files${source ? `/${source}` : ''}`);
  }

  // Stats endpoint
  async getStats(): Promise<Stats> {
    return this.request('/stats');
  }

  // Log endpoints
  async getLogList(): Promise<LogFile[]> {
    return this.request('/logdata');
  }

  async getLogFile(name: string): Promise<string> {
    const response = await fetch(`${API_BASE}/logdata/${name}`);
    if (!response.ok) {
      throw new Error('Failed to fetch log file');
    }
    return response.text();
  }

  // Session endpoint
  async getSession(): Promise<SessionInfo> {
    return this.request('/session');
  }

  // Sequence endpoint
  async compileSequence(data: any): Promise<any> {
    return this.request('/sequence', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }
}

export const apiClient = new ApiClient();
