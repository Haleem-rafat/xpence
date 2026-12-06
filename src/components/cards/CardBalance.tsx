import { Icon } from 'components/icon';
import { P } from 'components/typography';
import { ECardType } from 'enums/cardStateEnums';
import { BalanceFormatter } from 'helpers/balanceFormatter';
import { useEffect, useState } from 'react';
import CardBody from './CardBody';
import { CardBalanceProps } from './cards.types';

// Card body with balance display action
const CardBalance: React.FC<CardBalanceProps> = ({
  cardType,
  holderName,
  cardNumber = '',
  size = 'medium',
  balance = 0,
  currency = '',
  ...props
}) => {
  const cardBodyProps = { ...props, size, cardType };
  const [last4digits, setDigits] = useState('');

  useEffect(() => {
    setDigits(cardNumber.slice(-4));
  }, [cardNumber]);

  return (
    <CardBody {...cardBodyProps}>
      <div className="mb-[16px] text-soft-white">
        <p className="text-[12px]  font-light">Available Balance</p>

        <p className="text-2xl font-semibold">
          <BalanceFormatter
            value={balance}
            currencyCode={currency}
            fixedComponent={children => <span className="text-[12px] font-light">{children}</span>}
            decimalComponent={children => (
              <span className="ml-1 text-[12px] font-medium">{children}</span>
            )}
          />
        </p>
      </div>

      <div className="text-soft-white">
        <button
          className={`border-[1px] ${
            cardType === ECardType.VIRTUAL ? 'border-soft-white' : 'border-primary-aqua-green'
          } flex items-center rounded-[4px] py-[8px] px-[16px] text-[14px]`}>
          <Icon name="plus" size="small" className="mr-2 h-[12px] w-[12px] text-soft-white" />
          Add Money
        </button>
      </div>

      <div className="mt-[16px]">
        <div className={`text-soft-white`}>
          <p className="text-[12px]">{holderName}</p>
        </div>
        <div className="text-soft-white">
          {size === 'medium' || size === 'small' ? (
            <P semibold xsmall>
              * {last4digits}
            </P>
          ) : (
            <P semibold medium>
              * {last4digits}
            </P>
          )}
        </div>
      </div>
    </CardBody>
  );
};

export default CardBalance;
