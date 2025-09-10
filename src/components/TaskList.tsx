import React from 'react';
import { Calendar, ChevronDown, ClipboardList } from 'lucide-react';

interface Task {
  id: number;
  customerName: string;
  description: string;
  status: 'New' | 'In Progress' | 'Done';
  createdAt: string;
}

interface TaskListProps {
  tasks: Task[];
  onUpdateStatus: (id: number, newStatus: string) => void;
  loading: boolean;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, onUpdateStatus, loading }) => {
  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'New':
        return { 
          label: 'New', 
          className: 'bg-primary-100 text-primary-700 border border-primary-200',
          dotColor: 'bg-primary-500'
        };
      case 'In Progress':
        return { 
          label: 'In Progress', 
          className: 'bg-warning-100 text-warning-700 border border-warning-200',
          dotColor: 'bg-warning-500'
        };
      case 'Done':
        return { 
          label: 'Completed', 
          className: 'bg-success-100 text-success-700 border border-success-200',
          dotColor: 'bg-success-500'
        };
      default:
        return { 
          label: status, 
          className: 'bg-gray-100 text-gray-700 border border-gray-200',
          dotColor: 'bg-gray-500'
        };
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden animate-fade-in">
        <div className="p-8">
          <div className="animate-pulse">
            <div className="h-6 bg-gray-200 rounded w-1/4 mb-6"></div>
            {[...Array(5)].map((_, i) => (
              <div key={i} className="border-b border-gray-100 last:border-b-0 py-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1 space-y-3">
                    <div className="h-5 bg-gray-200 rounded w-1/3"></div>
                    <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/4"></div>
                  </div>
                  <div className="h-8 bg-gray-200 rounded-lg w-24"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-12 text-center animate-fade-in">
        <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-6 flex items-center justify-center">
          <ClipboardList className="w-8 h-8 text-gray-400" strokeWidth={1.5} />
        </div>
        <h3 className="text-xl font-semibold text-gray-700 mb-2">No Tasks Found</h3>
        <p className="text-gray-500 max-w-sm mx-auto">
          No tasks match the current filter criteria. Try selecting a different filter or add a new task.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden animate-slide-up">
      {/* Mobile View */}
      <div className="block lg:hidden">
        <div className="p-6 border-b border-gray-200 bg-gray-50">
          <h3 className="font-semibold text-gray-900 text-lg">Tasks Overview</h3>
        </div>
        <div className="divide-y divide-gray-100">
          {tasks.map((task, index) => {
            const statusConfig = getStatusConfig(task.status);
            return (
              <div 
                key={task.id} 
                className="p-6 animate-slide-up hover:bg-gray-50 transition-colors duration-200"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-gray-900 truncate">
                        {task.customerName}
                      </h4>
                      <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                        {task.description}
                      </p>
                    </div>
                    <span className={`
                      inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium flex-shrink-0
                      ${statusConfig.className}
                    `}>
                      <div className={`w-1.5 h-1.5 rounded-full ${statusConfig.dotColor}`}></div>
                      {statusConfig.label}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Calendar className="w-4 h-4" />
                      <span>{formatDate(task.createdAt)}</span>
                    </div>
                    
                    <div className="relative">
                      <select
                        value={task.status}
                        onChange={(e) => onUpdateStatus(task.id, e.target.value)}
                        className="appearance-none bg-gray-50 border border-gray-300 rounded-lg px-3 py-2 pr-8 text-sm cursor-pointer hover:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                      >
                        <option value="New">New</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Done">Completed</option>
                      </select>
                      <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Desktop Table View */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Customer Name
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Task Description
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Created Date
              </th>
              <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {tasks.map((task, index) => {
              const statusConfig = getStatusConfig(task.status);
              return (
                <tr 
                  key={task.id} 
                  className="hover:bg-gray-50 transition-colors duration-200 animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-900">
                      {task.customerName}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div 
                      className="text-sm text-gray-700 max-w-xs line-clamp-2" 
                      title={task.description}
                    >
                      {task.description}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span>{formatDate(task.createdAt)}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`
                      inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium
                      ${statusConfig.className}
                    `}>
                      <div className={`w-1.5 h-1.5 rounded-full ${statusConfig.dotColor}`}></div>
                      {statusConfig.label}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="relative inline-block">
                      <select
                        value={task.status}
                        onChange={(e) => onUpdateStatus(task.id, e.target.value)}
                        className="appearance-none bg-white border border-gray-300 rounded-lg px-3 py-2 pr-8 text-sm cursor-pointer hover:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 min-w-[140px]"
                      >
                        <option value="New">New</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Done">Completed</option>
                      </select>
                      <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TaskList;