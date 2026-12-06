import { Button, CardsLimitProgressBar, CardsLimitProgressBarProps, P } from 'components';
import React from 'react';
import { getProgressBarColor } from 'utils/cardUtils';

import { BalanceFormatter } from 'helpers/balanceFormatter';
import { EProgressLength } from '../cardsLimitProgressBar';

export interface CardsLimitProps {
  progress: CardsLimitProgressBarProps['progress'];
  amount: number;
  totalNumber: number;
  currencyCode: string;
  long?: boolean;
  onDarkBackground: boolean;
  disabled?: boolean;
  onBtnClick?: React.MouseEventHandler<HTMLButtonElement> | undefined;
}

export const CardsLimit: React.FC<CardsLimitProps> = ({
  progress,
  amount,
  totalNumber,
  long,
  currencyCode,
  onDarkBackground,
  disabled,
  onBtnClick,
}) => {
  return (
    <div className={`${long ? 'max-w-[40rem]' : 'max-w-[31.25rem]'} `}>
      <div
        className={`flex items-center justify-between ${
          onDarkBackground ? 'text-white' : 'text-secondary-space-blue'
        } mb-2.5 font-medium`}>
        <P
          className={`${
            disabled ? 'text-secondary-space-blue/40' : ''
          } font-medium dark:text-white`}>
          Card limit
        </P>
        <Button
          size="small"
          endIcon="arrow-right"
          variant="primary"
          disabled={disabled}
          className="group px-0 text-sm font-bold transition-transform delay-100 duration-150"
          iconClassName={`${onDarkBackground ? 'text-white' : ''} ${
            disabled ? 'text-secondary-space-blue/40 dark:text-gray' : ''
          }`}
          onClick={onBtnClick}>
          <P
            className={`${onDarkBackground ? 'text-white' : ''}
            ${disabled ? 'text-secondary-space-blue/40 dark:text-gray' : ''}`}>
            Change card limit
          </P>
        </Button>
      </div>
      <CardsLimitProgressBar
        progress={progress}
        state={getProgressBarColor(progress)}
        length={EProgressLength.MEDIUM}
        disabled={disabled}
      />
      <P
        className={`
        ${onDarkBackground ? 'text-white' : 'text-gray-dark'} 
        ${disabled ? 'text-secondary-space-blue/40' : ''} 
        mt-2 font-medium `}
        small>
        <BalanceFormatter
          inline
          floatingDecimal={false}
          value={amount || 0}
          currencyCode={currencyCode}
          fixedComponent={children => <span>{children}</span>}
          decimalComponent={children => <span>{children}</span>}
        />{' '}
        left from{' '}
        <BalanceFormatter
          inline
          floatingDecimal={false}
          value={totalNumber || 0}
          currencyCode={currencyCode}
          fixedComponent={children => <span>{children}</span>}
          decimalComponent={children => <span>{children}</span>}
        />
      </P>
    </div>
  );
};
