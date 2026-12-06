import classNames from 'classnames';
import React, { useId, useState } from 'react';

import { Icon, IconProps } from '../icon';

import './index.css';
import PINInput from './pinInput';
import TextArea from './textArea';

export interface InputProps
  extends React.DetailedHTMLProps<React.InputHTMLAttributes<HTMLInputElement>, HTMLInputElement> {
  title: string;
  placeHolder?: string;
  icon?: IconProps['name'];
  password?: boolean;
  disabled?: boolean;
  invalid?: boolean;
  width?: string;
  iconClassNames?: string;
  inputClassNames?: string;
  labelDisabled?: boolean;
  endLabel?: string;
  endLabelClassName?: string;
  type?: string;
  onClick?: () => void;
}

export const Input: React.FC<InputProps> = ({
  title = 'Floating outlined',
  placeHolder = title,
  type = 'text',
  width = 'w-64',
  password,
  icon,
  disabled = false,
  invalid = false,
  endLabel,
  endLabelClassName,
  ...inputProps
}) => {
  const [viewPass, setViewPass] = useState(false);
  const inputId = useId();

  let inputType = type;
  if (password) {
    if (viewPass) {
      inputType = 'text';
    } else {
      inputType = 'password';
    }
  }

  return (
    <div className={`form-field ${width}`}>
      <div className={classNames('form-control', width, { disabled: disabled, invalid: invalid })}>
        <input
          type={inputType}
          placeholder={placeHolder}
          id={inputId}
          className="form-input dark-input peer"
          {...inputProps}
          disabled={disabled}
        />

        {!inputProps.labelDisabled && (
          <label
            htmlFor={inputId}
            className={`absolute top-2 z-10 origin-[0] -translate-y-4 scale-75
          transform text-sm text-gray-dark duration-300 focus:text-white ${
            disabled ? 'bg-gray-dark' : 'bg-secondary-space-blue'
          }
          left-4 bg-transparent px-2 
          text-transparent peer-placeholder-shown:top-1/2 
          peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:scale-100 peer-focus:top-2
          peer-focus:-translate-y-4 peer-focus:scale-75 peer-focus:bg-secondary-space-blue peer-focus:px-2 peer-focus:text-soft-white`}>
            {title}
          </label>
        )}

        {icon && !password && (
          <div
            className={`absolute top-[30%] right-3 h-6 w-7
        ${disabled ? 'bg-gray-dark' : 'bg-secondary-space-blue'} flex justify-end`}>
            <Icon
              name={icon}
              className={`ml-auto text-soft-white ${inputProps.iconClassNames}`}></Icon>
          </div>
        )}

        {endLabel && (
          <div
            className={`absolute top-[1rem] right-6 h-6 w-7
        ${
          disabled ? 'bg-gray-dark' : 'bg-secondary-space-blue'
        } flex justify-end ${endLabelClassName}`}>
            {endLabel}
          </div>
        )}

        {password && (
          <Icon
            name={viewPass ? 'hide' : 'show'}
            className={classNames('end-icon', {
              'text-soft-white': !invalid,
              'text-red': invalid,
            })}
            onClick={() => setViewPass(p => !p)}></Icon>
        )}

        {!password && invalid && (
          <Icon className="end-icon !cursor-default text-red" name="danger-circle" />
        )}
      </div>
    </div>
  );
};

export { PINInput, TextArea };
