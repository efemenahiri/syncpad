
import React from 'react';
import { User, DocumentVersion } from './types';

export const MOCK_USERS: User[] = [
  { id: '1', name: 'Alex River', color: '#3b82f6' },
  { id: '2', name: 'Casey Sun', color: '#10b981' },
  { id: '3', name: 'Jamie Doe', color: '#f59e0b' },
];

export const VERSION_HISTORY: DocumentVersion[] = [
  { id: 'v1', timestamp: new Date(Date.now() - 3600000), author: 'Alex River', changes: 'Initial draft' },
  { id: 'v2', timestamp: new Date(Date.now() - 1800000), author: 'Casey Sun', changes: 'Updated introduction and header' },
  { id: 'v3', timestamp: new Date(Date.now() - 600000), author: 'Jamie Doe', changes: 'Refined core feature list' },
];

export const SHORTCUTS = [
  { key: '⌘ + B', action: 'Bold' },
  { key: '⌘ + I', action: 'Italic' },
  { key: '⌘ + K', action: 'Insert Link' },
  { key: '⌘ + /', action: 'AI Assist' },
  { key: '⌘ + S', action: 'Manual Save' },
];
