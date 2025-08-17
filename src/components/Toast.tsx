import React, { useState, useEffect } from 'react';
import { Snackbar } from '@mui/material';

interface ToastProps {
  message: string;
  open: boolean;
  duration?: number;
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, open, duration = 3000, onClose }) => {
  useEffect(() => {
    if (open) {
      const timer = setTimeout(onClose, duration);
      return () => clearTimeout(timer);
    }
  }, [open, duration, onClose]);

  return (
    <Snackbar
      open={open}
      message={message}
      autoHideDuration={duration}
      onClose={onClose}
      aria-live="polite"
    />
  );
};

export default Toast;