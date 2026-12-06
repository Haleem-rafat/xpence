import { useState } from 'react';
import { Button, H2, Icon, P } from 'components';
import { AddMoneyCard } from 'components/addMoneyCard';
import { EAddMoneyCardType } from 'components/addMoneyCard/addMoneyCardInterface';
import { ECardType } from 'enums/cardStateEnums';
import { showCardNumber } from 'helpers/cardNumber';
import { useAppSelector } from 'hooks';
import { selectMoveMoneyForm } from 'modules/account/_store/accountSlice';

import { EAddMoneyMethod } from 'modules/account/_store/accountSlice.types';
import { ChooseSourceCardStep, ChooseTargetCardStep, EnterAmountStep } from '.';

interface PreviewStepProps {
  onConfirm: () => void;
  canChange: {
    target: boolean;
    source: boolean;
  };
}

enum EMoveMoneyState {
  PREVIEW = 'PREVIEW',
  CHOOSE_SOURCE_CARD = 'CHOOSE_SOURCE_CARD',
  CHOOSE_TARGET_CARD = 'CHOOSE_TARGET_CARD',
  ENTER_AMOUNT = 'ENTER_AMOUNT',
}

const PreviewStep: React.FC<PreviewStepProps> = ({ onConfirm, canChange }) => {
  const moveMoneyForm = useAppSelector(selectMoveMoneyForm);
  const currencyCode = moveMoneyForm.source?.CurrencyCode;
  const amount = moveMoneyForm.amount;
  const source = moveMoneyForm.source;
  const target = moveMoneyForm.target;
  const addingMethod = moveMoneyForm.addingMethod;
  const btnDisabled = !source || !target || !amount;

  const [state, setState] = useState<EMoveMoneyState>(EMoveMoneyState.PREVIEW);

  const title =
    addingMethod === EAddMoneyMethod.CARD
      ? 'Add money from your Xpence card'
      : 'Add money from Wallet';
  const sourceName = addingMethod === EAddMoneyMethod.CARD ? 'Xpence' : 'Wallet';
  const targetCardType = target?.CardType === ECardType.VIRTUAL ? 'Virtual card' : 'Physical card';
  const targetName = `${target?.FullName} ${targetCardType} ${showCardNumber(
    target?.CardNumber || '',
  )}`;

  switch (state) {
    case EMoveMoneyState.PREVIEW:
      return (
        <div className="mt-8 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <H2>{title}</H2>
            <P>{`From ${sourceName} ${target?.FullName ? `to ${targetName}` : ''}`}</P>
          </div>

          <div className="flex w-full flex-col justify-center gap-8">
            {canChange.target ? (
              <AddMoneyCard
                type={EAddMoneyCardType.TO}
                source={target}
                btnOnClick={() => setState(EMoveMoneyState.CHOOSE_TARGET_CARD)}
              />
            ) : (
              <AddMoneyCard type={EAddMoneyCardType.TO} source={target} />
            )}

            {canChange.source ? (
              <AddMoneyCard
                type={EAddMoneyCardType.FROM}
                source={source}
                btnOnClick={() => setState(EMoveMoneyState.CHOOSE_SOURCE_CARD)}
              />
            ) : (
              <AddMoneyCard type={EAddMoneyCardType.FROM} source={source} />
            )}

            {source && target ? (
              <AddMoneyCard
                type={EAddMoneyCardType.AMOUNT}
                amount={amount}
                currencyCode={currencyCode}
                btnOnClick={() => setState(EMoveMoneyState.ENTER_AMOUNT)}
              />
            ) : (
              <AddMoneyCard
                type={EAddMoneyCardType.AMOUNT}
                amount={amount}
                currencyCode={currencyCode}
              />
            )}
            <Button
              size="large"
              variant="primary"
              onClick={onConfirm}
              fullWidth
              disabled={btnDisabled}>
              Confirm
            </Button>
          </div>
        </div>
      );
    case EMoveMoneyState.CHOOSE_SOURCE_CARD:
      return (
        <>
          <Icon
            name="arrow-left"
            className="absolute top-[3rem] cursor-pointer"
            onClick={() => setState(EMoveMoneyState.PREVIEW)}
          />
          <ChooseSourceCardStep
            onNextStep={() => {
              setState(EMoveMoneyState.PREVIEW);
            }}
          />
        </>
      );
    case EMoveMoneyState.CHOOSE_TARGET_CARD:
      return (
        <>
          <Icon
            name="arrow-left"
            className="absolute top-[3rem] cursor-pointer"
            onClick={() => setState(EMoveMoneyState.PREVIEW)}
          />
          <ChooseTargetCardStep
            onNextStep={() => {
              setState(EMoveMoneyState.PREVIEW);
            }}
          />
        </>
      );
    case EMoveMoneyState.ENTER_AMOUNT:
      return (
        <>
          <Icon
            name="arrow-left"
            className="absolute top-[3rem] cursor-pointer"
            onClick={() => setState(EMoveMoneyState.PREVIEW)}
          />
          <EnterAmountStep
            onNextStep={() => {
              setState(EMoveMoneyState.PREVIEW);
            }}
          />
        </>
      );
  }
};

export default PreviewStep;
