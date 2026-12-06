import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import * as LabelPrimitive from '@radix-ui/react-label';
import { Icon } from 'components/icon';
import React from 'react';

interface CheckboxProps {
  checked?: boolean;
  label?: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({ checked, label }) => {
  return (
    <form className="flex items-center">
      <CheckboxPrimitive.Root
        checked={checked}
        className="flex h-6 w-6 items-center justify-center rounded ring-1 ring-white hover:ring-primary-purple-hover">
        <CheckboxPrimitive.Indicator className="h-6 w-6 self-center rounded bg-primary-purple text-white ring-1 ring-primary-purple">
          <Icon name="check" className="text-white" />
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
      <LabelPrimitive.Label className="mx-3 text-sm font-medium text-gray-100">
        {label}
      </LabelPrimitive.Label>
    </form>
  );
};
