import React, { useState, useEffect } from 'react';
import { AlertCircle, CheckCircle, Info, AlertTriangle, X } from 'lucide-react';

export const Alert = ({ type = 'info', message, onClose, autoClose = true, duration = 5000 }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (!autoClose) return;

    const timer = setTimeout(() => {
      setIsVisible(false);
      if (onClose) onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [autoClose, duration, onClose]);

  if (!isVisible) return null;

  const alertConfig = {
    success: {
      className: 'alert-success',
      icon: CheckCircle,
      textColor: 'text-accent-800',
    },
    error: {
      className: 'alert-error',
      icon: AlertCircle,
      textColor: 'text-danger-800',
    },
    info: {
      className: 'alert-info',
      icon: Info,
      textColor: 'text-primary-800',
    },
    warning: {
      className: 'alert-warning',
      icon: AlertTriangle,
      textColor: 'text-warning-800',
    },
  };

  const config = alertConfig[type] || alertConfig.info;
  const Icon = config.icon;

  return (
    <div className={`alert ${config.className}`}>
      <div className="flex items-start gap-3 w-full">
        <Icon className="w-5 h-5 flex-shrink-0 mt-0.5" />
        <p className="flex-1 font-medium">{message}</p>
        <button
          onClick={() => {
            setIsVisible(false);
            if (onClose) onClose();
          }}
          className="flex-shrink-0 p-1 hover:opacity-70 transition-opacity"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
