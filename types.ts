
export interface User {
  id: string;
  name: string;
  color: string;
  avatar?: string;
}

export interface CursorPosition {
  x: number;
  y: number;
  label: string;
  color: string;
}

export interface DocumentVersion {
  id: string;
  timestamp: Date;
  author: string;
  changes: string;
}

export interface EditorState {
  content: string;
  selection: {
    start: number;
    end: number;
  };
}
