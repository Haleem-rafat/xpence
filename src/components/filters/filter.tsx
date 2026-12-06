import React from 'react';
import { Button } from 'components/button';
import { Icon } from 'components/icon';

export interface FilterProps
  extends React.DetailedHTMLProps<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    HTMLButtonElement
  > {
  disabled?: boolean;
  filled?: boolean;
  dateRange?: string;
  numOfFills?: number;
  onFilter?: () => void;
  onClear?: () => void;
}

export const Filters: React.FC<FilterProps> = ({
  disabled,
  filled,
  numOfFills,
  dateRange,
  onClear,
  onFilter,
  ...props
}) => {
  const [state, setState] = React.useState({
    dateRange,
    numOfFills,
    filled,
  });

  React.useEffect(() => {
    if (!filled) return setState({ dateRange: '', numOfFills: 0, filled: false });

    setState({ dateRange, numOfFills, filled });

    return () => {
      setState({ dateRange: '', numOfFills: 0, filled: false });
    };
  }, [dateRange, filled, numOfFills]);

  onClear = () => {
    setState({ dateRange: '', numOfFills: 0, filled: false });
  };

  if (state.filled && state.numOfFills) {
    if (state.numOfFills > 1)
      return (
        <Button
          startIcon="filter"
          disabled={disabled}
          className={`${disabled ? 'bg-gray-dark text-white' : ''}`}
          size="medium"
          variant="secondary">
          <p>Filter</p>

          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-aqua-green p-1 text-white">
            {state.numOfFills >= 10 ? '+9' : state.numOfFills}
          </span>
        </Button>
      );

    if (state.numOfFills === 1)
      return (
        <div
          className={`flex w-fit items-center gap-[8px] rounded-[8px] bg-gray-light px-5 py-[8px] transition-colors duration-300 hover:bg-primary-purple-hover hover:text-gray-light ${
            disabled && 'bg-gray-dark text-white hover:bg-gray-dark'
          }`}>
          <button
            disabled={disabled}
            className={`flex items-center justify-center gap-3`}
            onClick={onFilter}>
            <Icon name="calendar" className="group-hover:[&_svg]:bg-soft-white"  size="medium" />
            <p>{state.dateRange}</p>
          </button>
          <button onClick={onClear} disabled={disabled}>
            <Icon name="cross" className="group-hover:[&_svg]:bg-soft-white" size="medium" />
          </button>
        </div>
      );
  }

  return (
    <Button
      startIcon="filter"
      disabled={disabled}
      className={`${disabled ? 'bg-gray-dark text-white' : ''}`}
      size="medium"
      variant="secondary">
      <p>Filter</p>
    </Button>
  );
};

// export interface FilterResultProps {
//   disabled: false
//   dateRange?: string
//   onFilter?: () => void
//   onClear?: () => void
// }

// export const filterResults = ({
//   dateRange,
//   onFilter,
//   onClear,
//   disabled,
// }: FilterResultProps) => {
//   console.log('filter rendered')

//   return (

//   )
// }
