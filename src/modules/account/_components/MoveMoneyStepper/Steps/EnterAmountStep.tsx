import { Button, H2, Icon, Input, P } from 'components';
import { useAppDispatch, useAppSelector } from 'hooks';
import { selectMoveMoneyForm, updateMoveMoneyForm } from 'modules/account/_store/accountSlice';
import { showCardNumber } from 'helpers/cardNumber';
import { BalanceFormatter } from 'helpers/balanceFormatter';
import { ECardType } from 'enums/cardStateEnums';

import { EAddMoneyMethod } from 'modules/account/_store/accountSlice.types';

interface EnterWalletAmountStepProps {
  onNextStep: () => void;
}

const EnterWalletAmountStep: React.FC<EnterWalletAmountStepProps> = ({ onNextStep }) => {
  const dispatch = useAppDispatch();

  const moveMoneyForm = useAppSelector(selectMoveMoneyForm);
  const amount = moveMoneyForm.amount;
  const source = moveMoneyForm.source;
  const target = moveMoneyForm.target;
  const targetLimit = moveMoneyForm.targetLimit;
  const addingMethod = moveMoneyForm.addingMethod;

  const maxLimit = Math.max(
    Math.min(Number(targetLimit) - Number(target?.Balance), Number(source?.Balance)),
    0,
  );
  const isAmountInRange = amount > 0 && amount <= maxLimit;

  const renderNumber = (amount: number, currency: string) => {
    return (
      <BalanceFormatter
        value={amount || 0}
        currencyCode={currency}
        fixedComponent={children => <span>{children}</span>}
        decimalComponent={children => <P xsmall>{children}</P>}
      />
    );
  };

  const maxAllowedBalance = renderNumber(maxLimit, source?.CurrencyCode || '');
  const currentCardBalance = renderNumber(target?.Balance || 0, target?.CurrencyCode || '');
  const targetCardNumber = showCardNumber(target?.CardNumber || '');

  const handleAmountChange = (amount: number) => {
    dispatch(updateMoveMoneyForm({ amount }));
  };

  const title =
    addingMethod === EAddMoneyMethod.CARD
      ? 'Add money from your Xpence card'
      : 'Add money from Wallet';
  const sourceName = addingMethod === EAddMoneyMethod.CARD ? 'Xpence' : 'Wallet';
  const targetCardType = target?.CardType === ECardType.VIRTUAL ? 'Virtual card' : 'Physical card';
  const targetName = `${target?.FullName} ${targetCardType} ${targetCardNumber}`;

  return (
    <div className="mt-8 flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <H2>{title}</H2>
        <P>
          Please enter the amount you want to transfer from {sourceName} to {targetName}
        </P>
      </div>

      <div className="flex w-full flex-col justify-center gap-4">
        <Input
          width="w-full"
          title="Amount"
          autoFocus
          placeholder="Please Enter Amount"
          autoComplete="off"
          type="number"
          value={amount > 0 ? String(amount) : undefined}
          endLabel={source?.CurrencyCode}
          endLabelClassName={`${amount > 0 ? 'text-soft-white' : 'text-gray'}`}
          onChange={e => handleAmountChange(Number(e.currentTarget.value))}
        />
        <div className="flex items-center">
          <Icon
            name="mark"
            className={`${isAmountInRange ? 'text-primary-aqua-green' : 'text-white'}`}
          />
          <P className="ml-[18px] flex gap-2">
            You can add no more than
            <span className="flex items-center">{maxAllowedBalance}</span>
            to this card
          </P>
        </div>
        <div className="flex items-center">
          <Icon name="xpence-card" className="text-white" />
          <P className="ml-[18px] flex gap-2">
            Current card {targetCardNumber} balance
            <span className="flex items-center">{currentCardBalance}</span>
          </P>
        </div>
      </div>

      <Button
        size="large"
        variant="primary"
        fullWidth
        disabled={!isAmountInRange}
        onClick={onNextStep}>
        Add Amount
      </Button>
    </div>
  );
};

export default EnterWalletAmountStep;
