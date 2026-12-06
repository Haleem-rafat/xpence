import { BalanceFormatter } from 'helpers/balanceFormatter';
import CardBody from './CardBody';
import { BlockedCardProps } from './cards.types';

// Blocked Card View Component
const BlockedCard: React.FC<BlockedCardProps> = ({
  cardState,
  balance = 0,
  currency = '',
  ...props
}) => {
  const cardBodyProps = { ...props, cardState };

  return (
    <CardBody {...cardBodyProps}>
      <div className="text-center text-soft-white">
        <p className="mb-2 text-2xl font-bold">Blocked</p>
        <p className="text-[12px]">Your old Xpence card is blocked.</p>
        <div className="text-[12px] text-gray-light opacity-30">
          <p className="mt-7 mb-10">
            <BalanceFormatter
              value={balance}
              currencyCode={currency}
              fixedComponent={children => <span className="font-semibold">{children}</span>}
              decimalComponent={children => <span className="font-semibold">{children}</span>}
            />
          </p>
          <p className="mb-1">{props.holderName}</p>
          <p>
            <span>{props.cardNumber}</span>
          </p>
        </div>
      </div>
    </CardBody>
  );
};
export default BlockedCard;
