import React from 'react';
import { TextField } from '@material-ui/core';
import { TimePicker as MuiTimePicker } from '@material-ui/pickers';

interface TimePickerProps {
  label: string;
  value: Date | null;
  onChange: (date: Date | null) => void;
  className?: string;
}

const TimePicker: React.FC<TimePickerProps> = ({ label, value, onChange, className }) => {
  return (
    <MuiTimePicker
      label={label}
      value={value}
      onChange={onChange}
      renderInput={(props) => <TextField {...props} className={className} aria-label="Time Picker" />}
    />
  );
};

export default TimePicker;