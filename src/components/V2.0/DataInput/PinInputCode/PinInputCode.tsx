import cls from 'classnames';
import { forwardRef, HTMLAttributes, InputHTMLAttributes, useId } from 'react';
import classes from './PinInputCode.module.css';

interface PinCodeInputProps extends InputHTMLAttributes<HTMLInputElement> {
  focused: boolean;
  hideBorder?: boolean;
}

const PinCodeInput = forwardRef<HTMLInputElement, PinCodeInputProps>(function PinCodeInput(
  { focused, hideBorder = false, disabled = true, value, ...rest },
  ref?,
) {
  const classNames = cls(classes['pin-input'], '!p-1', {
    'border-0': focused,
    'border-secondary-space-blue': hideBorder,
  });

  return (
    <div
      className={cls('w-fit rounded-[4px] p-[1px]', {
        'bg-gradient-to-tr from-primary-purple via-secondary-blue to-secondary-dark-blue': focused,
      })}>
      {value === '*' ? (
        <input
          ref={ref || null}
          className={cls(classNames, 'pb-2', 'tablet:!text-3xl')}
          readOnly={disabled}
          value="*"
          type="password"
          {...rest}
        />
      ) : (
        <input
          ref={ref || null}
          className={cls(
            classNames,
            'py-[10px] px-[15px]',
            'flex items-center justify-center',
            'tablet:!text-[26px]',
          )}
          readOnly={disabled}
          value={value}
          {...rest}
        />
      )}
    </div>
  );
});

interface PinInputGroupProps {
  count: number;
  valueArr: (string | number)[];
  containerProps?: HTMLAttributes<HTMLSpanElement>;
  pinInputProps?: Omit<PinCodeInputProps, 'value' | 'focused'>;
  focusedAddedCondition?: boolean;
  hideBorder?: boolean;
  inputRefs?: React.MutableRefObject<HTMLInputElement[]>;
}

/** A group of `PinCodeInput` components with `count` number */
export const PinInputGroup: React.FC<PinInputGroupProps> = ({
  count,
  valueArr,
  containerProps,
  pinInputProps,
  focusedAddedCondition = true,
  hideBorder = false,
  inputRefs,
}) => {
  const groupId = useId();
  const inputArray = inputRefs ? inputRefs.current : [...Array(+count)];

  return (
    <>
      {inputArray.map((_, idx) => {
        const isFocused = Boolean(focusedAddedCondition && idx === valueArr.length);
        const inputVal = valueArr[idx]?.toString();

        return (
          <span
            className={cls(classes.group, {
              [`${containerProps?.className}`]: !!containerProps?.className,
            })}
            {...containerProps}
            key={`${groupId}-${idx}`}>
            <PinCodeInput
              ref={inputRefs && (elm => (inputRefs.current[idx] = elm!))}
              value={inputVal || '-'}
              focused={isFocused}
              hideBorder={hideBorder}
              {...pinInputProps}
            />
          </span>
        );
      })}
    </>
  );
};

export default PinCodeInput;
