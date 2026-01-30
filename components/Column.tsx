import React from 'react';
import { Task, Status, User } from '../types';
import TaskCard from './TaskCard';
import { Plus } from 'lucide-react';
import { translations, Language } from '../translations';

interface ColumnProps {
  status: Status;
  title: string;
  tasks: Task[];
  users: User[];
  onTaskDrop: (taskId: string, status: Status) => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
  onAddNew: () => void;
  language: Language;
}

const Column: React.FC<ColumnProps> = ({
  status,
  title,
  tasks,
  users,
  onTaskDrop,
  onEditTask,
  onDeleteTask,
  onAddNew,
  language,
}) => {
  const t = translations[language];

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('text/plain');
    if (taskId) {
      onTaskDrop(taskId, status);
    }
  };

  const handleDragStart = (e: React.DragEvent, taskId: string) => {
    e.dataTransfer.setData('text/plain', taskId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const statusColors = {
    TODO: 'bg-gray-100/50 border-gray-200',
    DOING: 'bg-blue-50/50 border-blue-100',
    DONE: 'bg-green-50/50 border-green-100',
  };

  const statusHeaderColors = {
    TODO: 'bg-gray-200 text-gray-700',
    DOING: 'bg-blue-100 text-blue-700',
    DONE: 'bg-green-100 text-green-700',
  };

  return (
    <div
      className={`flex flex-col h-full min-w-[300px] w-full lg:w-1/3 rounded-xl border-2 border-dashed ${statusColors[status]} transition-colors p-4`}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${statusHeaderColors[status]}`}>
            {title}
          </span>
          <span className="text-gray-400 text-sm font-medium">{tasks.length}</span>
        </div>
        <button
          onClick={onAddNew}
          className="p-1 hover:bg-gray-200 rounded text-gray-500 transition"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      <div className="flex flex-col gap-3 flex-1 overflow-y-auto no-scrollbar pb-10">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            assignee={users.find((u) => u.id === task.assigneeId)}
            onEdit={onEditTask}
            onDelete={onDeleteTask}
            onDragStart={handleDragStart}
          />
        ))}
        {tasks.length === 0 && (
            <div className="h-32 flex flex-col items-center justify-center text-gray-400 border-2 border-dashed border-gray-200 rounded-lg">
                <span className="text-sm">{t.emptyState}</span>
            </div>
        )}
      </div>
    </div>
  );
};

export default Column;