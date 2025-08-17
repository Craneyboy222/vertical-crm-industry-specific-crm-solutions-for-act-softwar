import React from 'react';
import { Stepper as MuiStepper, Step, StepLabel } from '@mui/material';

interface StepperProps {
  steps: string[];
  activeStep: number;
}

const Stepper: React.FC<StepperProps> = ({ steps, activeStep }) => {
  return (
    <MuiStepper activeStep={activeStep} aria-label="Progress Stepper">
      {steps.map((label, index) => (
        <Step key={index} completed={index < activeStep}>
          <StepLabel>{label}</StepLabel>
        </Step>
      ))}
    </MuiStepper>
  );
};

export default Stepper;