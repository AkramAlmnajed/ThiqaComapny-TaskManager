import React from 'react';
import { FileText, Circle, Clock, CheckCircle } from 'lucide-react';

interface FilterButtonsProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
  taskCounts: { [key: string]: number };
}

const FilterButtons: React.FC<FilterButtonsProps> = ({ activeFilter, onFilterChange, taskCounts }) => {
  const filters = [
    { 
      key: 'All', 
      label: 'All Tasks', 
      icon: FileText,
      activeClass: 'bg-gray-700 text-white border-gray-700',
      inactiveClass: 'bg-white text-gray-700 border-gray-300 hover:border-gray-400 hover:bg-gray-50'
    },
    { 
      key: 'New', 
      label: 'New', 
      icon: Circle,
      activeClass: 'bg-primary-500 text-white border-primary-500',
      inactiveClass: 'bg-white text-gray-700 border-gray-300 hover:border-primary-300 hover:bg-primary-50'
    },
    { 
      key: 'In Progress', 
      label: 'In Progress', 
      icon: Clock,
      activeClass: 'bg-warning-500 text-white border-warning-500',
      inactiveClass: 'bg-white text-gray-700 border-gray-300 hover:border-warning-300 hover:bg-warning-50'
    },
    { 
      key: 'Done', 
      label: 'Completed', 
      icon: CheckCircle,
      activeClass: 'bg-success-500 text-white border-success-500',
      inactiveClass: 'bg-white text-gray-700 border-gray-300 hover:border-success-300 hover:bg-success-50'
    }
  ];

  return (
    <div className="flex flex-wrap gap-3 mb-8 animate-slide-down">
      {filters.map((filter) => {
        const IconComponent = filter.icon;
        const isActive = activeFilter === filter.key;
        
        return (
          <button
            key={filter.key}
            onClick={() => onFilterChange(filter.key)}
            className={`
              inline-flex items-center gap-3 px-5 py-3 rounded-xl font-medium text-sm
              border transition-all duration-200 transform hover:scale-105 
              focus:outline-none focus:ring-2 focus:ring-offset-2
              ${isActive 
                ? `${filter.activeClass} shadow-md` 
                : `${filter.inactiveClass} shadow-sm hover:shadow-md`
              }
            `}
          >
            <IconComponent className="w-4 h-4" strokeWidth={2} />
            <span>{filter.label}</span>
            <span className={`
              ml-1 px-2.5 py-0.5 rounded-full text-xs font-bold min-w-[24px] text-center
              ${isActive 
                ? 'bg-white bg-opacity-25 text-white' 
                : 'bg-gray-100 text-gray-600'
              }
            `}>
              {taskCounts[filter.key] || 0}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default FilterButtons;