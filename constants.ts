import { Project, Task, User } from './types';

export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Tanaka Taro', avatar: 'https://picsum.photos/id/1005/60/60', email: 'tanaka@example.com' },
  { id: 'u2', name: 'Suzuki Hanako', avatar: 'https://picsum.photos/id/1011/60/60', email: 'suzuki@example.com' },
  { id: 'u3', name: 'Sato Ken', avatar: 'https://picsum.photos/id/1027/60/60', email: 'sato@example.com' },
];

export const INITIAL_PROJECT: Project = {
  id: 'p1',
  name: 'My Project',
  members: MOCK_USERS,
};

// Start with empty tasks as requested
export const INITIAL_TASKS: Task[] = [];
