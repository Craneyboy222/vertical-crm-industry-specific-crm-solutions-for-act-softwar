import React, { useState } from 'react';
import Stepper from './Stepper';
import { Button } from '@mui/material';

interface WizardProps {
  steps: React.ReactNode[];
  labels: string[];
}

const Wizard: React.FC<WizardProps> = ({ steps, labels }) => {
  const [activeStep, setActiveStep] = useState(0);

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  return (
    <div aria-label="Wizard Component">
      <Stepper steps={labels} activeStep={activeStep} />
      <div>{steps[activeStep]}</div>
      <div>
        <Button disabled={activeStep === 0} onClick={handleBack}>Back</Button>
        <Button
          variant="contained"
          color="primary"
          onClick={handleNext}
        >
          {activeStep === steps.length - 1 ? 'Finish' : 'Next'}
        </Button>
      </div>
    </div>
  );
};

export default Wizard;