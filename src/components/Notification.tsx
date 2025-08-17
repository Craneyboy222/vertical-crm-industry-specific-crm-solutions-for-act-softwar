import React from 'react';
import { Snackbar, SnackbarContent } from '@mui/material';

interface NotificationProps {
  message: string;
  open: boolean;
  onClose: () => void;
  variant: 'default' | 'success' | 'error' | 'info' | 'warning';
}

const Notification: React.FC<NotificationProps> = ({ message, open, onClose, variant }) => {
  return (
    <Snackbar open={open} onClose={onClose} autoHideDuration={6000} aria-live="polite">
      <SnackbarContent message={message} style={{ backgroundColor: getVariantColor(variant) }} />
    </Snackbar>
  );
};

function getVariantColor(variant: string) {
  switch (variant) {
    case 'success':
      return 'green';
    case 'error':
      return 'red';
    case 'info':
      return 'blue';
    case 'warning':
      return 'orange';
    default:
      return 'grey';
  }
}

export default Notification;