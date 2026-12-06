import React from 'react';
import * as RadioGroupPrimitive from '@radix-ui/react-radio-group';
import './index.css';
interface Options {
  id: string;
  title: React.ReactNode;
  component?: React.ReactNode;
}
interface RadioButtonProps {
  defaultValue?: string /* option id */;
  options?: Options[];
  disabled?: boolean;
  onValueChange?: (value: string) => void;
}

export const RadioButton: React.FC<RadioButtonProps> = ({
  defaultValue = '1',
  options = [],
  disabled = false,
  onValueChange,
}) => {
  const [value, setValue] = React.useState(defaultValue);

  return (
    <form>
      <RadioGroupPrimitive.Root
        defaultValue={defaultValue}
        onValueChange={e => {
          if (onValueChange) onValueChange(e);
          setValue(e);
        }}
        value={value}>
        <div className="mt-2 space-y-2">
          {options.map(option => (
            <div key={option.id} className="flex flex-col justify-start">
              <div className="flex items-center">
                <RadioGroupPrimitive.Item
                  id={option.id}
                  value={option.id}
                  disabled={disabled}
                  className="relative h-3 w-3 rounded-full bg-gray outline outline-1 outline-offset-2 outline-gray
                hover:bg-white hover:outline-white radix-disabled:bg-gray
                radix-disabled:outline-gray radix-state-checked:bg-secondary-dark-blue radix-state-checked:outline-primary-purple">
                  <RadioGroupPrimitive.Indicator className="leading-0 absolute inset-0 flex items-center justify-center">
                    <div className="h-2 w-2 rounded-full bg-primary-purple"></div>
                  </RadioGroupPrimitive.Indicator>
                </RadioGroupPrimitive.Item>
                <label
                  htmlFor={option.id}
                  className="mx-2 block cursor-pointer text-sm font-medium text-gray-100">
                  {option.title}
                </label>
              </div>
              {option?.component}
            </div>
          ))}
        </div>
      </RadioGroupPrimitive.Root>
    </form>
  );
};
