import * as ProgressPrimitive from '@radix-ui/react-progress';
import classNames from 'classnames';
import { EProgressBar } from 'enums/progressBar';
import React from 'react';

export enum EProgressLength {
  SHORT = 'SHORT',
  MEDIUM = 'MEDIUM',
  LONG = 'LONG',
  FULL = 'FULL',
}

export interface CardsLimitProgressBarProps {
  progress: number;
  state: EProgressBar;
  length?: EProgressLength;
  disabled?: boolean;
  className?: string;
}

export const CardsLimitProgressBar: React.FC<CardsLimitProgressBarProps> = ({
  progress,
  state,
  length,
  disabled,
  className,
}) => {
  const getProgressBarColor = () => {
    switch (state) {
      case EProgressBar.SUFFICIENT_SECONDARY:
        return 'bg-primary-aqua-green';
      case EProgressBar.SUFFICIENTLY:
        return 'bg-secondary-light-blue';
      case EProgressBar.LESS:
        return 'bg-yellow';
      case EProgressBar.CRITICAL:
        return 'bg-red';
      case EProgressBar.DISABLED:
        return 'bg-gray-dark';
      default:
        return 'bg-secondary-light-blue';
    }
  };

  const getLength = (length: EProgressLength | undefined) => {
    switch (length) {
      case EProgressLength.SHORT:
        return 'max-w-[31.25rem]';
      case EProgressLength.MEDIUM:
        return 'max-w-[40rem]';
      case EProgressLength.LONG:
        return 'max-w-[448px] lg:max-w-[780px]';
      case EProgressLength.FULL:
        return 'max-w-full';
      default:
        return 'max-w-[31.25rem]';
    }
  };

  return (
    <ProgressPrimitive.Root
      value={progress}
      className={classNames('h-2 overflow-hidden rounded-lg', getLength(length), className, {
        'bg-gray': disabled,
        'bg-gray-light': !disabled,
      })}>
      <ProgressPrimitive.Indicator
        style={{ width: `${progress}%` }}
        className={`h-full rounded-lg ${disabled ? 'bg-gray-dark' : getProgressBarColor()}`}
      />
    </ProgressPrimitive.Root>
  );
};
