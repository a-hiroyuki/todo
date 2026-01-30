import { Project, Task, User } from './types';

export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Alex Go', avatar: 'https://picsum.photos/id/1005/60/60', email: 'alex@example.com' },
  { id: 'u2', name: 'Sarah Rust', avatar: 'https://picsum.photos/id/1011/60/60', email: 'sarah@example.com' },
  { id: 'u3', name: 'Mike TS', avatar: 'https://picsum.photos/id/1027/60/60', email: 'mike@example.com' },
];

export const INITIAL_PROJECT: Project = {
  id: 'p1',
  name: 'Backend Migration (Go)',
  members: MOCK_USERS,
};

export const INITIAL_TASKS: Task[] = [
  {
    id: 't1',
    title: 'Setup Go Environment',
    description: 'Install Go 1.22 and configure GOPATH.',
    status: 'DONE',
    assigneeId: 'u1',
    priority: 'HIGH',
    dueDate: '2023-10-25',
    createdAt: new Date().toISOString(),
  },
  {
    id: 't2',
    title: 'Design Database Schema',
    description: 'Create ER diagram for the new user service.',
    status: 'DOING',
    assigneeId: 'u2',
    priority: 'HIGH',
    dueDate: '2023-10-28',
    createdAt: new Date().toISOString(),
  },
  {
    id: 't3',
    title: 'Implement Auth Middleware',
    description: 'JWT validation using Gin framework.',
    status: 'TODO',
    assigneeId: 'u1',
    priority: 'MEDIUM',
    createdAt: new Date().toISOString(),
  },
  {
    id: 't4',
    title: 'Frontend Integration',
    description: 'Connect React frontend to the new API endpoints.',
    status: 'TODO',
    assigneeId: 'u3',
    priority: 'LOW',
    dueDate: '2023-11-05',
    createdAt: new Date().toISOString(),
  },
];
