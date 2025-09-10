import { useState, useEffect } from 'react';
import Header from './components/Header';
import FilterButtons from './components/FilterButtons';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import Toast from './components/Toast';

interface Task {
  id: number;
  customerName: string;
  description: string;
  status: 'New' | 'In Progress' | 'Done';
  createdAt: string;
}

interface ToastState {
  message: string;
  type: 'success' | 'error' | 'info';
  show: boolean;
}

const App = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filteredTasks, setFilteredTasks] = useState<Task[]>([]);
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [showForm, setShowForm] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [toast, setToast] = useState<ToastState>({ message: '', type: 'info', show: false });

  // Fetch tasks from JSON file
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setLoading(true);
        setError('');
        
        const response = await fetch('/tasks.json');
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (!Array.isArray(data)) {
          throw new Error('Invalid data received');
        }
        
        setTasks(data);
        showToast('Tasks loaded successfully', 'success');
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Error loading data';
        setError(errorMessage);
        showToast(`Error: ${errorMessage}`, 'error');
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  // Filter tasks based on active filter
  useEffect(() => {
    if (activeFilter === 'All') {
      setFilteredTasks(tasks);
    } else {
      setFilteredTasks(tasks.filter(task => task.status === activeFilter));
    }
  }, [tasks, activeFilter]);

  // Calculate task counts for filter buttons
  const getTaskCounts = () => {
    return {
      'All': tasks.length,
      'New': tasks.filter(task => task.status === 'New').length,
      'In Progress': tasks.filter(task => task.status === 'In Progress').length,
      'Done': tasks.filter(task => task.status === 'Done').length
    };
  };

  const showToast = (message: string, type: 'success' | 'error' | 'info') => {
    setToast({ message, type, show: true });
  };

  const handleAddTask = (newTaskData: { customerName: string; description: string; status: string }) => {
    const newTask: Task = {
      id: Date.now(),
      ...newTaskData,
      status: newTaskData.status as 'New' | 'In Progress' | 'Done',
      createdAt: new Date().toISOString().split('T')[0]
    };
    
    setTasks(prevTasks => [newTask, ...prevTasks]);
    showToast('Task added successfully', 'success');
  };

  const handleUpdateStatus = (id: number, newStatus: string) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === id 
          ? { ...task, status: newStatus as 'New' | 'In Progress' | 'Done' }
          : task
      )
    );
    showToast('Task status updated successfully', 'success');
  };

  const handleFilterChange = (filter: string) => {
    setActiveFilter(filter);
  };

  const handleCloseToast = () => {
    setToast(prev => ({ ...prev, show: false }));
  };

  if (error && !loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center animate-scale-in">
          <div className="w-16 h-16 bg-danger-100 rounded-full mx-auto mb-6 flex items-center justify-center">
            <svg className="w-8 h-8 text-danger-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-3">Loading Error</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white rounded-xl transition-all duration-200 font-medium shadow-lg hover:shadow-xl transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
          >
            Retry Loading
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8 max-w-7xl">
        <Header 
          onAddTask={() => setShowForm(true)} 
          taskCount={tasks.length}
        />
        
        <FilterButtons
          activeFilter={activeFilter}
          onFilterChange={handleFilterChange}
          taskCounts={getTaskCounts()}
        />
        
        <TaskList
          tasks={filteredTasks}
          onUpdateStatus={handleUpdateStatus}
          loading={loading}
        />
        
        {showForm && (
          <TaskForm
            onAddTask={handleAddTask}
            onClose={() => setShowForm(false)}
          />
        )}
        
        {toast.show && (
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={handleCloseToast}
          />
        )}
      </main>
    </div>
  );
};

export default App;