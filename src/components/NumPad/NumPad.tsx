import { Icon } from 'components/icon';
import { memo } from 'react';
import type { ButtonProps } from 'react-daisyui';
import { Button, Kbd } from 'react-daisyui';

interface NumPadProps {
  onKeyPadPress: (e: React.MouseEvent, number: string | number) => void;
  onErasePress: (e: React.MouseEvent) => void;
  keysDisabled?: boolean;
  eraseDisabled?: boolean;
}

const StyledButton: React.FC<
  ButtonProps & {
    value: string | number;
    keysDisabled: boolean;
    onKeyPadPress: (e: React.MouseEvent, number: string | number) => void;
  }
> = memo(
  function StyledButton({ value, keysDisabled, onKeyPadPress, ...props }) {
    return (
      <Button
        variant="outline"
        animation={true}
        shape="circle"
        color="primary"
        disabled={keysDisabled}
        tabIndex={-1}
        className="flex aspect-square h-[17vw] max-h-[75px] w-[17vw] max-w-[75px] content-center items-center justify-center !outline-none dark:border-white dark:text-white dark:hover:border-none desktop:h-[75px] desktop:w-[75px]"
        onClick={e => onKeyPadPress(e, value)}
        {...props}>
        <Kbd className="aspect-square border-none bg-transparent text-3xl font-bold">{value}</Kbd>
      </Button>
    );
  },
  (prev, next) => prev.keysDisabled === next.keysDisabled,
);

const NumPad: React.FC<NumPadProps> = ({
  onKeyPadPress,
  onErasePress,
  keysDisabled = false,
  eraseDisabled = false,
}) => {
  return (
    <div className="grid w-fit grid-cols-[repeat(3,min-content)] grid-rows-[repeat(4,min-content)] gap-4 dark:text-white">
      {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map(item => (
        <StyledButton
          key={item}
          value={item}
          keysDisabled={keysDisabled}
          onKeyPadPress={onKeyPadPress}
        />
      ))}
      <div className="col-start-2 m-0 p-0">
        <StyledButton value={0} keysDisabled={keysDisabled} onKeyPadPress={onKeyPadPress} />
      </div>

      {/* Erase Button */}
      <Button
        animation={true}
        shape="circle"
        disabled={eraseDisabled}
        tabIndex={-1}
        className="group col-start-3 h-full w-full border-none !bg-transparent !outline-none hover:text-secondary-dark-blue disabled:opacity-40"
        onClick={onErasePress}>
        <Icon
          name="fi_delete"
          className="m-2 !h-auto !w-full text-primary-purple group-hover:text-secondary-dark-blue dark:text-white group-hover:dark:text-secondary-dark-blue"
        />
      </Button>
    </div>
  );
};

export default NumPad;
