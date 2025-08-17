import React from 'react';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';

interface Option {
  label: string;
  value: string;
}

interface RadioProps {
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  options: Option[];
  name: string;
}

const CustomRadio: React.FC<RadioProps> = ({ value, onChange, options, name }) => (
  <RadioGroup name={name} value={value} onChange={onChange}>
    {options.map((option) => (
      <FormControlLabel key={option.value} value={option.value} control={<Radio />} label={option.label} />
    ))}
  </RadioGroup>
);

export default CustomRadio;