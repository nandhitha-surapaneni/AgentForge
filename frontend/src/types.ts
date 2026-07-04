export type AppState = 'auth' | 'landing' | 'generating' | 'workspace';

export type TabType = 'code' | 'preview';

export type Theme = 'dark' | 'light';

export interface ProjectState {
  id: string;
  name: string;
  prompt: string;
  status: 'Ready' | 'Generating' | 'Error' | 'Completed' | 'Failed' | 'In Progress';
  timestamp: Date;
  data?: any;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'agent';
  agentType?: 'System Architect' | 'Frontend Expert' | 'Backend Engineer' | 'Deployment Expert';
  routedFromSimpleMode?: boolean;
  content: string;
  timestamp: Date;
}
