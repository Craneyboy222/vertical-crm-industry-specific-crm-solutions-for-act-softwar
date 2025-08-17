import React from 'react';
import TextField from '@mui/material/TextField';

interface TextareaProps {
  label: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
  rows?: number;
  required?: boolean;
}

const Textarea: React.FC<TextareaProps> = ({ label, value, onChange, rows = 4, required = false }) => (
  <TextField
    variant="outlined"
    label={label}
    value={value}
    onChange={onChange}
    multiline
    rows={rows}
    required={required}
    fullWidth
  />
);

export default Textarea;