import React from 'react';
import SVG from 'react-inlinesvg';

type typeValues = 'basic' | 'country';
export type countriesValue =
  | 'egypt'
  | 'uae'
  | 'uk'
  | 'albania'
  | 'armania'
  | 'aruba'
  | 'australia'
  | 'austria'
  | 'bahrain'
  | 'bangladesh'
  | 'brazil'
  | 'british-columbia'
  | 'canada'
  | 'china'
  | 'cyprus'
  | 'denmark'
  | 'estonia'
  | 'france'
  | 'georgia'
  | 'germany'
  | 'ghana'
  | 'greece'
  | 'india'
  | 'indonesia';

interface CommonProps {
  classNames?: string;
}

interface FlagsProp extends BasicFlagsProps, CountryFlagsProps {
  type: typeValues;
}

interface BasicFlagsProps extends CommonProps {
  symbol: string;
}

interface CountryFlagsProps extends CommonProps {
  country: countriesValue;
  size?: string;
}

export const Flags: React.FC<FlagsProp> = ({ type = 'basic', ...props }) => {
  switch (type) {
    case 'basic':
      return <BasicFlag {...props} />;
    case 'country':
      return <CountryFlag {...props} />;
    default:
      return <BasicFlag {...props} />;
  }
};

// Basic Flag
export const BasicFlag: React.FC<BasicFlagsProps> = ({ symbol = '*', classNames }) => {
  return (
    <div
      className={`flex h-[79px] w-[69px] items-center justify-center rounded-[4px] border-[1px] border-soft-white py-[16px] px-[24px] text-soft-white transition-colors duration-300 hover:border-primary-purple ${classNames}`}>
      <p className="text-[36px] leading-[120%]">{symbol}</p>
    </div>
  );
};

// Country flags component
export const CountryFlag: React.FC<CountryFlagsProps> = ({
  country = 'bahrain',
  classNames,
  size = 'small',
}) => {
  if (size === 'large') classNames += ` w-10 h-10`;
  else if (size === 'small') classNames += ` w-4 h-4`;
  else if (size === 'medium') classNames += ` w-6 h-6`;

  return <SVG src={`/assets/icons/flags/${country}-flag.svg`} className={`${classNames}`} />;
};
