import classNames from 'classnames';
import { Icon } from 'components/icon';
import React from 'react';
import './index.css';

interface BodyProps {
  disabled?: boolean;
  className?: string;
  fullWidth?: boolean;
}

export const SearchInput: React.FC<
  BodyProps & React.DetailedHTMLProps<React.InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>
> = ({ disabled, fullWidth = false, className, ...inputProps }) => {
  return (
    <div
      className={classNames('relative', {
        'w-100': fullWidth,
        'w-64': !fullWidth,
      })}>
      <div>
        <label
          htmlFor="default-search"
          className={classNames(
            'sr-only mb-2 text-sm font-medium',
            'text-gray-900  dark:text-gray-300',
            'dark:text-gray-300',
          )}>
          Search
        </label>

        <div
          className={classNames(
            'relative',
            'text-gray-800  focus:text-gray-800 dark:text-gray-300 dark:focus:text-gray-300',
            {
              'hover:text-blue-500': !disabled,
            },
          )}>
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <Icon name="search" className="stroke-[#130F26] dark:stroke-gray-300" />
          </div>
          <input
            type="search"
            id="default-search"
            className={classNames(
              'block h-14 w-full rounded-lg border p-4 pl-12 font-medium focus:outline-none focus:ring-0',
              'border-gray-200 placeholder:text-secondary-space-blue focus:text-secondary-space-blue',
              'dark:border-gray-200 dark:bg-transparent dark:placeholder:text-gray-200 dark:focus:text-gray-200',
              { [`${className}`]: !!className },
            )}
            placeholder="Search"
            {...inputProps}
            disabled={disabled ? true : false}
          />
        </div>
      </div>
    </div>
  );
};
