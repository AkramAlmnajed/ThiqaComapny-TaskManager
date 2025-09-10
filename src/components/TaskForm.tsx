import React, { useState } from 'react';
import { X, User, FileText, Circle, Clock, CheckCircle } from 'lucide-react';

interface TaskFormProps {
  onAddTask: (task: { customerName: string; description: string; status: string }) => void;
  onClose: () => void;
}

const TaskForm: React.FC<TaskFormProps> = ({ onAddTask, onClose }) => {
  const [formData, setFormData] = useState({
    customerName: '',
    description: '',
    status: 'New'
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const statusOptions = [
    { 
      value: 'New', 
      label: 'New', 
      icon: Circle,
      className: 'bg-primary-100 text-primary-700 border-primary-200',
      radioColor: 'border-primary-500'
    },
    { 
      value: 'In Progress', 
      label: 'In Progress', 
      icon: Clock,
      className: 'bg-warning-100 text-warning-700 border-warning-200',
      radioColor: 'border-warning-500'
    },
    { 
      value: 'Done', 
      label: 'Completed', 
      icon: CheckCircle,
      className: 'bg-success-100 text-success-700 border-success-200',
      radioColor: 'border-success-500'
    }
  ];

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    
    if (!formData.customerName.trim()) {
      newErrors.customerName = 'Customer name is required';
    } else if (formData.customerName.trim().length < 2) {
      newErrors.customerName = 'Customer name must be at least 2 characters';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    } else if (formData.description.trim().length < 5) {
      newErrors.description = 'Description must be at least 5 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onAddTask(formData);
      setFormData({ customerName: '', description: '', status: 'New' });
      onClose();
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-lg animate-scale-in">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Add New Task</h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all duration-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
              <User className="w-4 h-4" />
              Customer Name
              <span className="text-danger-500">*</span>
            </label>
            <input
              type="text"
              value={formData.customerName}
              onChange={(e) => handleInputChange('customerName', e.target.value)}
              className={`w-full px-4 py-3 border rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                errors.customerName 
                  ? 'border-danger-300 bg-danger-50 text-danger-900' 
                  : 'border-gray-300 hover:border-gray-400 focus:border-primary-500'
              }`}
              placeholder="Enter customer name"
            />
            {errors.customerName && (
              <p className="text-danger-600 text-sm mt-2 animate-slide-down flex items-center gap-1">
                {errors.customerName}
              </p>
            )}
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
              <FileText className="w-4 h-4" />
              Task Description
              <span className="text-danger-500">*</span>
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              rows={4}
              className={`w-full px-4 py-3 border rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none ${
                errors.description 
                  ? 'border-danger-300 bg-danger-50 text-danger-900' 
                  : 'border-gray-300 hover:border-gray-400 focus:border-primary-500'
              }`}
              placeholder="Enter a detailed description of the task"
            />
            {errors.description && (
              <p className="text-danger-600 text-sm mt-2 animate-slide-down">
                {errors.description}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Initial Status
            </label>
            <div className="space-y-3">
              {statusOptions.map((option) => {
                const IconComponent = option.icon;
                const isSelected = formData.status === option.value;
                
                return (
                  <label
                    key={option.value}
                    className={`flex items-center p-4 border rounded-xl cursor-pointer transition-all duration-200 hover:shadow-sm ${
                      isSelected
                        ? 'border-primary-500 bg-primary-50 shadow-sm'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="status"
                      value={option.value}
                      checked={isSelected}
                      onChange={(e) => handleInputChange('status', e.target.value)}
                      className="sr-only"
                    />
                    <div className={`flex items-center justify-center w-5 h-5 rounded-full border-2 mr-4 ${
                      isSelected ? option.radioColor : 'border-gray-300'
                    }`}>
                      {isSelected && (
                        <div className={`w-2.5 h-2.5 rounded-full animate-scale-in ${
                          option.value === 'New' ? 'bg-primary-500' :
                          option.value === 'In Progress' ? 'bg-warning-500' : 'bg-success-500'
                        }`}></div>
                      )}
                    </div>
                    <IconComponent className="w-5 h-5 mr-3 text-gray-500" />
                    <span className={`px-3 py-1.5 rounded-lg text-sm font-medium ${option.className}`}>
                      {option.label}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="flex gap-3 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-xl hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white font-medium rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
            >
              Add Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;