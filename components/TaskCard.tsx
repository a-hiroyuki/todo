import React from 'react';
import { Calendar, Trash2, Edit2, AlertCircle } from 'lucide-react';
import { Task, User } from '../types';
import Avatar from './Avatar';

interface TaskCardProps {
  task: Task;
  assignee?: User;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onDragStart: (e: React.DragEvent, taskId: string) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, assignee, onEdit, onDelete, onDragStart }) => {
  const priorityColor = {
    LOW: 'bg-blue-100 text-blue-700',
    MEDIUM: 'bg-amber-100 text-amber-700',
    HIGH: 'bg-red-100 text-red-700',
  };

  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, task.id)}
      className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-all cursor-grab active:cursor-grabbing group relative animate-in fade-in duration-300"
    >
      <div className="flex justify-between items-start mb-2">
        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${priorityColor[task.priority]}`}>
          {task.priority}
        </span>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(task)}
            className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-gray-100 rounded-full transition"
          >
            <Edit2 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-gray-100 rounded-full transition"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <h3 className="font-medium text-gray-800 mb-1 leading-tight">{task.title}</h3>
      <p className="text-sm text-gray-500 mb-4 line-clamp-2">{task.description}</p>

      <div className="flex items-center justify-between border-t border-gray-100 pt-3 mt-auto">
        <div className="flex items-center gap-2">
          <Avatar user={assignee} size="sm" />
        </div>

        {task.dueDate && (
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <Calendar className="w-3.5 h-3.5" />
            <span>{new Date(task.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskCard;