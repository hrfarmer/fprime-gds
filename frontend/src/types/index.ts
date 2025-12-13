// Common types for F' GDS

export interface Command {
  id: number;
  template: {
    mnemonic: string;
    opcode: number;
    description: string;
    full_name: string;
  };
  args: Array<{
    name: string;
    value: any;
  }>;
  time: string;
}

export interface Event {
  id: number;
  template: {
    id: number;
    name: string;
    severity: string;
    format_string: string;
    description: string;
  };
  time: string;
  display_text: string;
}

export interface Channel {
  id: number;
  template: {
    id: number;
    name: string;
    full_name: string;
    ch_type: string;
  };
  val: any;
  time: string;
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
