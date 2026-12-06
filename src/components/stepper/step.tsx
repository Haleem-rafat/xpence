import classNames from 'classnames';
import React from 'react';

interface StepProps {
  inactive?: boolean;
  active?: boolean;
  completed?: boolean;
}

export const Step: React.FC<StepProps> = ({ inactive, active, completed }) => {
  let className = ``;
  if (inactive) className += `bg-primary-purple`;
  else if (completed || active)
    className += `bg-gradient-to-r from-primary-purple to-primary-aqua-green`;

  return (
    <div
      className={classNames('h-2 w-full overflow-hidden rounded-lg', { [className]: !!className })}
    />
  );
};
