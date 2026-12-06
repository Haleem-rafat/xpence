import { P } from 'components/typography';
import { ECardState } from 'enums/cardStateEnums';
import { useState, useEffect } from 'react';
import CardBody from './CardBody';
import { CardBasicProps } from './cards.types';

// Basic Plain Card
const CardBasic: React.FC<CardBasicProps> = ({
  size,
  holderName,
  cardNumber,
  cardState,
  ...props
}) => {
  const cardBodyProps = { ...props, size, cardState };
  const [last4digits, setDigits] = useState('');

  useEffect(() => {
    if (cardNumber) setDigits(cardNumber.slice(-4));
  }, [cardNumber]);

  return (
    <CardBody {...cardBodyProps} className={`${props.className} dark:border-[1px]`}>
      <div className="mt-[16px]">
        <div className={`text-soft-white`}>
          <p className="text-[12px]">{holderName}</p>
        </div>
        {last4digits && cardState !== ECardState.INACTIVE ? (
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
        ) : (
          <></>
        )}
      </div>
    </CardBody>
  );
};
export default CardBasic;
