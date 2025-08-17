import React from 'react';
import { TextField } from '@material-ui/core';
import { DatePicker as MuiDatePicker } from '@material-ui/pickers';

interface DatePickerProps {
  label: string;
  value: Date | null;
  onChange: (date: Date | null) => void;
  className?: string;
}

const DatePicker: React.FC<DatePickerProps> = ({ label, value, onChange, className }) => {
  return (
    <MuiDatePicker
      label={label}
      value={value}
      onChange={onChange}
      renderInput={(props) => <TextField {...props} className={className} aria-label="Date Picker" />}
    />
  );
};

export default DatePicker;