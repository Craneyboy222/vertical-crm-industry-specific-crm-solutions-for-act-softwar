import React from 'react';
import TextField from '@mui/material/TextField';

interface InputProps {
  label: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  required?: boolean;
  error?: boolean;
  helperText?: string;
}

const Input: React.FC<InputProps> = ({ label, value, onChange, type = 'text', required = false, error = false, helperText = '' }) => (
  <TextField
    variant="outlined"
    label={label}
    value={value}
    onChange={onChange}
    type={type}
    required={required}
    error={error}
    helperText={helperText}
    fullWidth
  />
);

export default Input;