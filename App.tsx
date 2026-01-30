import React, { useState } from 'react';
import { 
  Layout, 
  Search, 
  Bell, 
  UserPlus, 
  Plus, 
  Menu,
  MoreHorizontal
} from 'lucide-react';
import { INITIAL_PROJECT, INITIAL_TASKS } from './constants';
import { Task, Status } from './types';
import Column from './components/Column';
import TaskModal from './components/TaskModal';
import InviteModal from './components/InviteModal';
import Avatar from './components/Avatar';

const App: React.FC = () => {
  const [project] = useState(INITIAL_PROJECT);
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // CRUD Operations
  const handleSaveTask = (taskData: Partial<Task>) => {
    if (taskData.id) {
      // Edit existing
      setTasks((prev) =>
        prev.map((t) => (t.id === taskData.id ? { ...t, ...taskData } as Task : t))
      );
    } else {
      // Create new
      const newTask: Task = {
        ...taskData,
        id: Math.random().toString(36).substr(2, 9),
        createdAt: new Date().toISOString(),
      } as Task;
      setTasks((prev) => [...prev, newTask]);
    }
    setEditingTask(null);
  };

  const handleDeleteTask = (id: string) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      setTasks((prev) => prev.filter((t) => t.id !== id));
    }
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsTaskModalOpen(true);
  };

  const handleTaskDrop = (taskId: string, newStatus: Status) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t))
    );
  };

  // Filter tasks based on search
  const filteredTasks = tasks.filter((t) => 
    t.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    t.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex h-screen bg-gray-50 text-gray-900 font-sans overflow-hidden">
      {/* Sidebar - Mobile hidden for simplicity in this demo */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-gray-200">
        <div className="p-6 flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-lg">
                <Layout className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight">GoDo</span>
        </div>
        
        <nav className="flex-1 px-4 space-y-1">
            <div className="px-2 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Workspaces
            </div>
            <a href="#" className="flex items-center gap-3 px-3 py-2 text-sm font-medium bg-indigo-50 text-indigo-700 rounded-lg">
                <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
                Engineering
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-lg">
                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                Marketing
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-lg">
                <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
                Design
            </a>
        </nav>

        <div className="p-4 border-t border-gray-200">
             <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl p-4 text-white text-center">
                <p className="text-sm font-medium mb-2">Pro Plan</p>
                <p className="text-xs opacity-80 mb-3">Get access to unlimited boards</p>
                <button className="w-full py-1.5 bg-white/20 hover:bg-white/30 rounded-lg text-xs font-medium transition">
                    Upgrade
                </button>
             </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 h-16 px-4 sm:px-6 flex items-center justify-between z-10">
            <div className="flex items-center gap-4 flex-1">
                <button className="md:hidden p-2 -ml-2 text-gray-500">
                    <Menu className="w-6 h-6" />
                </button>
                <h1 className="text-lg font-bold text-gray-800 hidden sm:block">{project.name}</h1>
                <div className="h-6 w-px bg-gray-200 mx-2 hidden sm:block"></div>
                
                {/* Search */}
                <div className="relative max-w-md w-full sm:w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input 
                        type="text" 
                        placeholder="Search tasks..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-9 pr-4 py-1.5 bg-gray-100 border-transparent focus:bg-white border focus:border-indigo-500 rounded-md text-sm transition outline-none"
                    />
                </div>
            </div>

            <div className="flex items-center gap-3 sm:gap-6">
                <div className="flex -space-x-2 overflow-hidden">
                    {project.members.map(u => (
                        <Avatar key={u.id} user={u} className="ring-2 ring-white" />
                    ))}
                    <button 
                        onClick={() => setIsInviteModalOpen(true)}
                        className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center ring-2 ring-white hover:bg-gray-200 transition text-gray-500"
                    >
                        <Plus className="w-4 h-4" />
                    </button>
                </div>
                
                <div className="flex items-center gap-3 border-l border-gray-200 pl-6">
                    <button className="relative p-1 text-gray-500 hover:text-indigo-600 transition">
                        <Bell className="w-5 h-5" />
                        <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                    </button>
                     <Avatar user={project.members[0]} />
                </div>
            </div>
        </header>

        {/* Board Actions */}
        <div className="px-4 sm:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
               <h2 className="text-2xl font-bold text-gray-900">Board</h2>
               <p className="text-sm text-gray-500 mt-1">Manage tasks and track progress.</p>
            </div>
            <div className="flex items-center gap-3">
                <button 
                    onClick={() => setIsInviteModalOpen(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition"
                >
                    <UserPlus className="w-4 h-4" />
                    <span className="hidden sm:inline">Invite</span>
                </button>
                <button 
                    onClick={() => {
                        setEditingTask(null);
                        setIsTaskModalOpen(true);
                    }}
                    className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 shadow-sm transition"
                >
                    <Plus className="w-4 h-4" />
                    <span>New Task</span>
                </button>
            </div>
        </div>

        {/* Kanban Board Area */}
        <div className="flex-1 overflow-x-auto overflow-y-hidden px-4 sm:px-8 pb-8">
            <div className="flex gap-6 h-full min-w-[900px]">
                <Column 
                    title="To Do" 
                    status="TODO" 
                    tasks={filteredTasks.filter(t => t.status === 'TODO')} 
                    users={project.members}
                    onTaskDrop={handleTaskDrop}
                    onEditTask={handleEditTask}
                    onDeleteTask={handleDeleteTask}
                    onAddNew={() => {
                        setEditingTask(null); // Reset
                        setIsTaskModalOpen(true);
                    }}
                />
                <Column 
                    title="In Progress" 
                    status="DOING" 
                    tasks={filteredTasks.filter(t => t.status === 'DOING')} 
                    users={project.members}
                    onTaskDrop={handleTaskDrop}
                    onEditTask={handleEditTask}
                    onDeleteTask={handleDeleteTask}
                    onAddNew={() => {
                        setEditingTask(null);
                        setIsTaskModalOpen(true);
                    }}
                />
                <Column 
                    title="Done" 
                    status="DONE" 
                    tasks={filteredTasks.filter(t => t.status === 'DONE')} 
                    users={project.members}
                    onTaskDrop={handleTaskDrop}
                    onEditTask={handleEditTask}
                    onDeleteTask={handleDeleteTask}
                    onAddNew={() => {
                        setEditingTask(null);
                        setIsTaskModalOpen(true);
                    }}
                />
            </div>
        </div>
      </main>

      {/* Modals */}
      <TaskModal 
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        onSave={handleSaveTask}
        initialTask={editingTask}
        users={project.members}
      />

      <InviteModal
        isOpen={isInviteModalOpen}
        onClose={() => setIsInviteModalOpen(false)}
        onInvite={(email) => {
            alert(`Invitation sent to ${email} (Mock Action)`);
        }}
      />
    </div>
  );
};

export default App;