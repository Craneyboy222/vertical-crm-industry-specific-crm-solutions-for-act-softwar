import React from 'react';
import { Alert as MuiAlert } from '@mui/material';
import { AlertProps } from '@mui/material/Alert';

interface CustomAlertProps extends AlertProps {
  message: string;
  severity: 'error' | 'warning' | 'info' | 'success';
}

const Alert: React.FC<CustomAlertProps> = ({ message, severity, ...props }) => {
  return (
    <MuiAlert severity={severity} {...props} role="alert" aria-live="assertive">
      {message}
    </MuiAlert>
  );
};

export default Alert;