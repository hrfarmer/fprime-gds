// Common types for F' GDS
// These match the JSON structure returned by Flask's get_dict() methods

export interface Command {
  time: string;
  raw_time?: string;
  name: string;
  id: number;
  args?: any[];
}

export interface Event {
  time: string;
  raw_time?: string;
  name: string;
  id: number;
  severity: string;
  args?: any[];
  display_text: string;
}

export interface Channel {
  time: string;
  raw_time?: string;
  name: string;
  id: number;
  display_text?: string;
  val?: any;
}

export interface FileTransfer {
  source: string;
  destination: string;
  state: string;
  start: string;
  end?: string;
  percent: number;
  uplink: boolean;
}

export interface Dictionary {
  commands?: Record<string, any>;
  events?: Record<string, any>;
  channels?: Record<string, any>;
}

export interface Stats {
  events?: number;
  channels?: number;
  commands?: number;
}

export interface LogFile {
  name: string;
  size: number;
  modified: string;
}

export interface SessionInfo {
  session: string;
}

export interface ApiError {
  errors: Array<{
    message: string;
    type: string;
  }>;
}
