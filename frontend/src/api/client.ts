import type { Command, Event, Channel, FileTransfer, Stats, LogFile, SessionInfo, ApiError } from '../types';

const API_BASE = '';  // Same origin as the React app will be served from Flask

class ApiClient {
  private sessionId: string | null = null;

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

  // Initialize session
  async initSession(): Promise<string> {
    if (this.sessionId) return this.sessionId;

    const data = await this.request<SessionInfo>('/session');
    this.sessionId = data.session;
    return this.sessionId;
  }

  // Ensure we have a session before making requests
  private async ensureSession(): Promise<string> {
    if (!this.sessionId) {
      await this.initSession();
    }
    return this.sessionId!;
  }

  // Dictionary endpoints - these return wrapped responses
  async getCommandDictionary(): Promise<any> {
    const response = await this.request<{ dictionary: any; project_version: string; framework_version: string; metadata: any }>('/dictionary/commands');
    return response.dictionary;
  }

  async getEventDictionary(): Promise<any> {
    const response = await this.request<{ dictionary: any; project_version: string; framework_version: string; metadata: any }>('/dictionary/events');
    return response.dictionary;
  }

  async getChannelDictionary(): Promise<any> {
    const response = await this.request<{ dictionary: any; project_version: string; framework_version: string; metadata: any }>('/dictionary/channels');
    return response.dictionary;
  }

  // History endpoints - REQUIRE session parameter
  async getCommands(params?: { start?: number; limit?: number }): Promise<Command[]> {
    const session = await this.ensureSession();
    const queryParams = new URLSearchParams({ session });

    if (params?.limit !== undefined) queryParams.append('limit', params.limit.toString());

    const query = queryParams.toString();
    const response = await this.request<{ history: Command[]; validation: number; errors: any[] }>(`/commands?${query}`);
    return response.history;
  }

  async sendCommand(command: string, args: Record<string, any> = {}): Promise<any> {
    // Convert args object to array format that Flask expects
    const argsList = Object.entries(args).map(([_key, value]) => String(value));

    return this.request(`/commands/${command}`, {
      method: 'PUT',
      body: JSON.stringify({
        key: '0xfeedcafe',
        arguments: argsList
      }),
    });
  }

  async getEvents(params?: { start?: number; limit?: number }): Promise<Event[]> {
    const session = await this.ensureSession();
    const queryParams = new URLSearchParams({ session });

    if (params?.limit !== undefined) queryParams.append('limit', params.limit.toString());

    const query = queryParams.toString();
    const response = await this.request<{ history: Event[]; validation: number; errors: any[] }>(`/events?${query}`);
    return response.history;
  }

  async getChannels(params?: { start?: number; limit?: number }): Promise<Channel[]> {
    const session = await this.ensureSession();
    const queryParams = new URLSearchParams({ session });

    if (params?.limit !== undefined) queryParams.append('limit', params.limit.toString());

    const query = queryParams.toString();
    const response = await this.request<{ history: Channel[]; validation: number; errors: any[] }>(`/channels?${query}`);
    return response.history;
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
    const response = await this.request<{ logs: LogFile[] }>('/logdata');
    return response.logs || [];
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
