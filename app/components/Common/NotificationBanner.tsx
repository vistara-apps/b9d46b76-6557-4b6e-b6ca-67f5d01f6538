'use client';

import { X, Info, AlertTriangle } from 'lucide-react';

interface NotificationBannerProps {
  message: string;
  variant: 'info' | 'warning';
  onClose?: () => void;
}

export default function NotificationBanner({ message, variant, onClose }: NotificationBannerProps) {
  const variants = {
    info: {
      bg: 'bg-blue-50',
      text: 'text-blue-800',
      icon: Info,
      iconColor: 'text-blue-500'
    },
    warning: {
      bg: 'bg-orange-50',
      text: 'text-orange-800',
      icon: AlertTriangle,
      iconColor: 'text-orange-500'
    }
  };

  const config = variants[variant];
  const Icon = config.icon;

  return (
    <div className={`${config.bg} ${config.text} p-4 rounded-lg flex items-center gap-3 animate-slide-up`}>
      <Icon className={`w-5 h-5 ${config.iconColor} flex-shrink-0`} />
      <p className="flex-1 text-sm">{message}</p>
      {onClose && (
        <button
          onClick={onClose}
          className="flex-shrink-0 hover:opacity-70 transition-opacity"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
