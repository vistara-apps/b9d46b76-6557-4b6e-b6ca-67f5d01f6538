'use client';

import { Plus } from 'lucide-react';

interface ActionFABProps {
  onClick: () => void;
  variant?: 'primary' | 'secondary';
}

export default function ActionFAB({ onClick, variant = 'primary' }: ActionFABProps) {
  const variants = {
    primary: 'bg-accent hover:bg-accent/90',
    secondary: 'bg-primary hover:bg-primary/90'
  };

  return (
    <button
      onClick={onClick}
      className={`fixed bottom-6 right-6 w-14 h-14 ${variants[variant]} text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center z-50`}
    >
      <Plus className="w-6 h-6" />
    </button>
  );
}
