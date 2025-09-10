import React from 'react';
import { Plus, Activity } from 'lucide-react';

interface HeaderProps {
  onAddTask: () => void;
  taskCount: number;
}

const Header: React.FC<HeaderProps> = ({ onAddTask, taskCount }) => {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8 animate-slide-down">
      <div className="space-y-2">
        <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 tracking-tight">
          Task Management System
        </h1>
        <div className="flex items-center gap-3 text-gray-600">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-primary-500 rounded-full animate-pulse"></div>
            <Activity className="w-4 h-4" />
            <span className="text-sm font-medium">
              Total Tasks: <span className="font-bold text-primary-600">{taskCount}</span>
            </span>
          </div>
        </div>
      </div>
      
      <button
        onClick={onAddTask}
        className="inline-flex items-center gap-3 px-6 py-3.5 bg-primary-500 hover:bg-primary-600 text-white font-medium rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl animate-bounce-subtle focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
      >
        <Plus className="w-5 h-5" strokeWidth={2} />
        <span>Add New Task</span>
      </button>
    </div>
  );
};

export default Header;