import React from 'react';
import MenuItem from '@mui/material/MenuItem';
import Select, { SelectChangeEvent } from '@mui/material/Select';

interface Option {
  label: string;
  value: string | number;
}

interface SelectProps {
  label: string;
  value: string | number;
  onChange: (event: SelectChangeEvent) => void;
  options: Option[];
}

const CustomSelect: React.FC<SelectProps> = ({ label, value, onChange, options }) => (
  <Select
    value={value}
    onChange={onChange}
    displayEmpty
    fullWidth
    inputProps={{ 'aria-label': label }}
  >
    {options.map((option) => (
      <MenuItem key={option.value} value={option.value}>
        {option.label}
      </MenuItem>
    ))}
  </Select>
);

export default CustomSelect;