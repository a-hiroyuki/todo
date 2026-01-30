export type Status = 'TODO' | 'DOING' | 'DONE';

export type Priority = 'LOW' | 'MEDIUM' | 'HIGH';

export interface User {
  id: string;
  name: string;
  avatar: string;
  email: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: Status;
  assigneeId?: string;
  dueDate?: string;
  priority: Priority;
  createdAt: string;
}

export interface Project {
  id: string;
  name: string;
  members: User[];
}