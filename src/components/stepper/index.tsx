import React from 'react';

import { Step } from './step';

export interface StepProps {
  onNextStep?: React.MouseEventHandler<HTMLButtonElement>;
  onPreviousStep?: React.MouseEventHandler<HTMLButtonElement>;
  activeStep?: number;
}
interface ProgressBarProps {
  activeIndex?: number;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  steps?: any[];
}

export const Stepper: React.FC<ProgressBarProps> = ({ activeIndex = 0, steps = [] }) => {
  return (
    <div>
      <div className="flex items-center gap-2">
        {steps?.map((s, i: number) => (
          <Step
            key={`step-${i}`}
            active={i === activeIndex}
            inactive={i > activeIndex}
            completed={i < activeIndex}
          />
        ))}
      </div>
      <div>{steps[activeIndex]}</div>
    </div>
  );
};
