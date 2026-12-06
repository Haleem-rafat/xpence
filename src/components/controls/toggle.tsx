import classNames from 'classnames';
import { useId } from 'react';

interface SwitchProps
  extends React.DetailedHTMLProps<React.InputHTMLAttributes<HTMLInputElement>, HTMLInputElement> {
  disabled?: boolean;
  checked?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const Toggle: React.FC<SwitchProps> = ({ disabled = false, checked = false, onChange }) => {
  const inputId = useId();

  return (
    <div className="relative inline-flex select-none flex-nowrap items-center">
      <span
        className={classNames('mr-2', {
          'text-secondary-space-blue dark:text-white': checked || !disabled,
          'text-gray': !checked,
          'text-gray-dark': disabled,
        })}>
        {checked ? 'On' : 'Off'}
      </span>

      <label className="relative inline-flex cursor-pointer items-center">
        <input
          type="checkbox"
          id={inputId}
          className="peer sr-only"
          disabled={disabled}
          readOnly
          checked={checked}
          onChange={onChange}
        />

        <div
          className={classNames(
            'h-6 w-11 rounded-full',

            'bg-gray peer-checked:bg-primary-aqua-green peer-disabled:bg-gray',
            'peer-checked:hover:bg-primary-aqua-green  peer-disabled:peer-checked:bg-gray',

            'after:absolute after:top-[2px] after:left-[2px] after:h-5 after:w-5',
            'after:rounded-full after:border after:border-gray-300 after:bg-white',
            "after:transition-all after:content-[''] ",

            'peer-checked:after:border-white',
            'peer-checked:after:translate-x-full peer-checked:visited:bg-secondary-space-blue',
            'peer-checked:target:bg-secondary-space-blue',
            'peer-checked:focus:bg-secondary-space-blue peer-focus:outline-none',
          )}
        />
      </label>
    </div>
  );
};
