'use client';

import { Toaster as Sonner } from 'sonner';

export function Toaster() {
  return (
    <Sonner
      position="top-right"
      toastOptions={{
        style: {
          background: 'white',
          color: '#333',
          border: '1px solid #e5e7eb',
        },
        className: 'toaster',
        duration: 3000,
      }}
    />
  );
}

