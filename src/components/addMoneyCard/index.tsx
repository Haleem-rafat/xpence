import { Button, Icon, P } from 'components';
import { ECardType } from 'enums/cardStateEnums';
import { BalanceFormatter } from 'helpers/balanceFormatter';
import { showCardNumber } from 'helpers/cardNumber';

import {
  AddMoneyCardAmountProps,
  AddMoneyCardProps,
  AddMoneyCardSourceProps,
  EAddMoneyCardSourceType,
  EAddMoneyCardType,
} from './addMoneyCardInterface';

const AddMoneyCardSource: React.FC<AddMoneyCardSourceProps> = ({
  source,
  type,
  className,
  btnOnClick,
}) => {
  let bgClassName = 'bg-secondary-blue';
  let sourceType = EAddMoneyCardSourceType.WALLET;

  if (source && 'CardType' in source) {
    if (source.CardType === ECardType.PALSTIC) {
      bgClassName = 'bg-primary-purple';
      sourceType = EAddMoneyCardSourceType.PHYSICAL_CARD;
    } else if (source.CardType === ECardType.VIRTUAL) {
      bgClassName = 'bg-primary-aqua-green';
      sourceType = EAddMoneyCardSourceType.VIRTUAL_CARD;
    }
  }

  const icon = type === EAddMoneyCardType.TO ? 'add-money' : 'add-from';
  const title = type === EAddMoneyCardType.TO ? 'Add money to' : 'Add money from';
  const subtitle =
    type === EAddMoneyCardType.TO
      ? 'Select a receiving card to send money to'
      : sourceType === EAddMoneyCardSourceType.WALLET
      ? 'Select a wallet to take money from'
      : 'Select a source card to take money from';

  const renderSourceDetails = () => {
    const isWallet = sourceType === EAddMoneyCardSourceType.WALLET;
    const cardNumber = source && 'CardNumber' in source ? showCardNumber(source.CardNumber) : '';

    return (
      <div>
        {isWallet ? (
          <div className="flex items-center">
            <Icon name="wallet" className="text-white"></Icon>
            <P className="ml-5" semibold large>
              Wallet
            </P>
          </div>
        ) : (
          <div className="flex flex-col">
            <P small>
              {sourceType === EAddMoneyCardSourceType.PHYSICAL_CARD && 'Physical card'}
              {sourceType === EAddMoneyCardSourceType.VIRTUAL_CARD && 'Virtual card'}
            </P>
            <div className="flex items-center">
              <Icon name="xpence-card" className="text-white" />
              <P className="ml-5" semibold large>
                {cardNumber}
              </P>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      className={`w-full max-w-[500px] text-white ${source ? 'min-h-[171px]' : 'min-h-[95px]'}
        flex-col justify-between rounded-3xl border-[1px] border-white border-opacity-20 ${className}`}>
      <div className="flex items-start justify-between p-6">
        <div className="flex items-center justify-center">
          <div className="flex h-[47px] w-[40px] min-w-[40px] items-center justify-center rounded-lg bg-gray-light">
            <Icon name={icon} className="text-secondary-space-blue" />
          </div>
          <div className="ml-4">
            <P semibold large>
              {title}
            </P>
            <P small>{subtitle}</P>
          </div>
        </div>
        {btnOnClick && (
          <div className="dark">
            <Button
              endIcon="arrow-right"
              size="small"
              variant="primary"
              className="whitespace-nowrap text-sm text-white hover:text-white active:text-white"
              onClick={btnOnClick}>
              {source ? 'Change' : 'Choose Card'}
            </Button>
          </div>
        )}
      </div>
      {source && (
        <div className={` rounded-b-3xl px-6 py-4 ${bgClassName}`}>
          <div className="flex items-center justify-between ">
            {renderSourceDetails()}

            <div className="text-right">
              <P small className="">
                Current balance
              </P>
              <BalanceFormatter
                value={source.Balance}
                currencyCode={source.CurrencyCode}
                fixedComponent={children => <P large semibold children={children} />}
                decimalComponent={children => <P medium semibold children={children} />}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const AddMoneyCardAmount: React.FC<AddMoneyCardAmountProps> = ({
  amount,
  currencyCode,
  btnOnClick,
  className,
}) => {
  return (
    <div
      className={`w-full max-w-[500px] text-white ${
        amount ? 'min-h-[171px]' : 'min-h-[95px]'
      } flex-col justify-between rounded-3xl border-[1px] border-white border-opacity-20 ${className}`}>
      <div className="flex items-start justify-between p-6">
        <div className="flex items-center justify-center">
          <div className="flex h-[47px] w-[40px] items-center justify-center rounded-lg bg-gray-light">
            <Icon name="cash" className=" text-secondary-space-blue" />
          </div>
          <div className="ml-4">
            <P semibold large>
              Select amount
            </P>
            <P small>How much money do you want to add?</P>
          </div>
        </div>
        {btnOnClick && (
          <div className="dark">
            <Button
              endIcon="arrow-right"
              size="small"
              variant="primary"
              className="whitespace-nowrap text-sm"
              onClick={btnOnClick}>
              {amount ? 'Change' : 'Add amount'}
            </Button>
          </div>
        )}
      </div>
      {Number(amount) > 0 && (
        <div className="flex h-[74px] items-center justify-between rounded-b-3xl bg-gray-light px-6 py-4 text-secondary-space-blue">
          <P large medium>
            Amount
          </P>
          <BalanceFormatter
            value={amount || 0}
            currencyCode={currencyCode}
            fixedComponent={children => <P large semibold children={children} />}
            decimalComponent={children => <P medium semibold children={children} />}
          />
        </div>
      )}
    </div>
  );
};

export const AddMoneyCard: React.FC<AddMoneyCardProps> = ({
  type,
  btnOnClick,
  className,
  source,
  amount,
  currencyCode,
}) => {
  switch (type) {
    case EAddMoneyCardType.AMOUNT:
      return (
        <AddMoneyCardAmount
          btnOnClick={btnOnClick}
          className={className}
          amount={amount}
          currencyCode={currencyCode}
        />
      );
    case EAddMoneyCardType.TO:
    case EAddMoneyCardType.FROM:
    default:
      return (
        <AddMoneyCardSource
          btnOnClick={btnOnClick}
          className={className}
          type={type}
          source={source}
        />
      );
  }
};
