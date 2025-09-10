import React, { useEffect } from 'react';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';

interface ToastProps {
  message: string;
  type: 'success' | 'error' | 'info';
  onClose: () => void;
  duration?: number;
}

const Toast: React.FC<ToastProps> = ({ message, type, onClose, duration = 5000 }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const getToastConfig = () => {
    switch (type) {
      case 'success':
        return {
          icon: CheckCircle,
          className: 'bg-success-500 text-white border-success-600',
          iconClassName: 'text-white'
        };
      case 'error':
        return {
          icon: AlertCircle,
          className: 'bg-danger-500 text-white border-danger-600',
          iconClassName: 'text-white'
        };
      case 'info':
      default:
        return {
          icon: Info,
          className: 'bg-primary-500 text-white border-primary-600',
          iconClassName: 'text-white'
        };
    }
  };

  const config = getToastConfig();
  const IconComponent = config.icon;

  return (
    <div className="fixed top-4 right-4 z-50 animate-slide-down">
      <div className={`
        flex items-center gap-3 px-6 py-4 rounded-xl shadow-lg border backdrop-blur-sm
        ${config.className} max-w-sm w-full
      `}>
        <IconComponent className={`w-5 h-5 flex-shrink-0 ${config.iconClassName}`} />
        <p className="text-sm font-medium flex-1">{message}</p>
        <button
          onClick={onClose}
          className="p-1 hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors duration-200"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default Toast;