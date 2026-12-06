import { Icon } from 'components/icon';
import { ECardType } from 'enums/cardStateEnums';
import { BalanceFormatter } from 'helpers/balanceFormatter';
import VisaLogo from './assets/svgs/visa-logo';
import { FrozenCardProps } from './cards.types';

// Frozen Card View Component
const FrozenCard: React.FC<FrozenCardProps> = ({
  balance = 0,
  currency = '',
  cardType,
  ...props
}) => {
  return (
    <div
      className={`h-[312px] w-[212px] p-6 ${
        cardType === ECardType.VIRTUAL ? 'frozen-bg-virtual' : 'frozen-bg'
      } `}>
      <div className="mb-5 mt-4">
        <img src="/assets/icons/xpence-logo-virtual.svg" className="h-5 w-[75px]" alt="" />
      </div>

      <div className="text-soft-white">
        <p className="mb-2 text-2xl font-bold">Frozen</p>
        <p className="text-xs">Your card is inactive until you unfreeze.</p>
        <div className="mt-4 text-xs text-gray-light opacity-60">
          <p className="mb-6">
            <BalanceFormatter
              value={balance}
              currencyCode={currency}
              fixedComponent={children => <span>{children}</span>}
              decimalComponent={children => <span>{children}</span>}
            />
          </p>
          <p className="mb-1">{props.holderName}</p>
          <p>
            <span className="flex">
              {props.cardNumber}
              <span className={`${cardType === ECardType.VIRTUAL ? 'flex' : 'hidden'}`}>
                <Icon name="cloud" size="small" className="mx-1 text-soft-white" />
                <p>Virtual</p>
              </span>
            </span>
          </p>
        </div>

        <div className="mt-8 flex items-center">
          <VisaLogo size="medium" />
        </div>
      </div>
    </div>
  );
};

export default FrozenCard;
