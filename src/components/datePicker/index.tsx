import DatePicker, { ReactDatePickerProps } from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import './index.css';
import { Input, InputProps } from 'components/inputTypes';
import React from 'react';

interface DatePickerProps {
  onChange: (date: Date) => void;
  title: string;
  darkMode?: boolean;
  minDate?: string | Date;
  maxDate?: string | Date;
}

export const DatePickerInput = ({
  title,
  darkMode = false,
  minDate = undefined,
  maxDate = undefined,
  onChange,
  ...props
}: ReactDatePickerProps & DatePickerProps) => {
  const CustomInput = React.forwardRef<HTMLInputElement, InputProps>(
    ({ value, title, onClick }, ref) => {
      return (
        <Input
          title={title}
          icon="calendar"
          value={value}
          onClick={onClick}
          width="100%"
          ref={ref}
          readOnly
        />
      );
    },
  );

  CustomInput.displayName = 'CustomInput';

  return (
    <DatePicker
      onChange={onChange}
      calendarClassName={darkMode ? 'dark-calendar' : ''}
      minDate={minDate ? new Date(minDate) : undefined}
      maxDate={maxDate ? new Date(maxDate) : undefined}
      title={title}
      customInput={<CustomInput title={title} />}
      {...props}
    />
  );
};
