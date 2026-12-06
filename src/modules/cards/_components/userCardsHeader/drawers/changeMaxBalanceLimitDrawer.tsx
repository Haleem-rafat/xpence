import { breakpoint } from 'constants/breakpoints';
import { Button, CardsLimitProgressBar, Drawer, H2, Icon, Input, P } from 'components';
import { ErrorSnackbar, SuccessSnackbar } from 'components/snackBar';
import { ECardType } from 'enums/cardStateEnums';
import { EProgressBar } from 'enums/progressBar';
import { BalanceFormatter } from 'helpers/balanceFormatter';
import { useAppDispatch, useAppSelector, useMediaQuery } from 'hooks';
import { CardControl } from 'modules/cards/_api/cardControls';
import { TUpdateControlLimitData } from 'modules/cards/_api/cardControls/cardsControls.types';
import {
  selectCardShown,
  selectShownCardLimit,
  setShownCardLimit,
} from 'modules/cards/_store/userCardsSlice';
import { FC, useState } from 'react';
import { EProgressLength } from 'components/cardsLimitProgressBar';

interface ChangeMaxBalanceLimitProps {
  onDimmerClick: React.MouseEventHandler<HTMLDivElement> | undefined;
  isOpen: boolean;
  onClose: () => void;
}

const ChangeMaxBalanceLimitDrawer: FC<ChangeMaxBalanceLimitProps> = ({
  onDimmerClick,
  isOpen,
  onClose,
}) => {
  const dispatch = useAppDispatch();
  const isMobile = useMediaQuery(breakpoint.mobile, breakpoint.tablet);
  const isTablet = useMediaQuery(breakpoint.tablet, breakpoint.desktop);

  const cardShown = useAppSelector(selectCardShown);
  const cardLimit = useAppSelector(selectShownCardLimit);

  const [maxBalanceNewValue, setMaxBalanceNewValue] = useState<number>(0);
  const [maxBalanceInput, setMaxBalanceInput] = useState<number>(cardLimit?.OwnerCardLimitAmount);

  const cardShownLastFourDigits = cardShown?.CardNumber.slice(-4);
  const cardHolderName = cardShown?.FullName;
  const cardType = cardShown?.CardType === ECardType.VIRTUAL ? 'Virtual card' : 'Physical card';

  const renderNumber = (amount: number, currency: string) => {
    return (
      <BalanceFormatter
        floatingDecimal={false}
        value={amount || 0}
        currencyCode={currency}
        fixedComponent={children => <span>{children}</span>}
        decimalComponent={children => <P xsmall>{children}</P>}
      />
    );
  };

  const currentBalance = renderNumber(cardShown?.Balance, cardShown?.CurrencyCode);
  const ownerMaximumBalance = renderNumber(
    cardLimit?.OwnerCardLimitAmount,
    cardLimit?.CurrencyCode,
  );
  const cardMaximumBalance = renderNumber(cardLimit?.CardLimitAmount, cardLimit?.CurrencyCode);

  const progressBarValue = (cardShown?.Balance / cardLimit?.OwnerCardLimitAmount) * 100;
  const isMaxBalanceInRange =
    cardShown?.Balance <= maxBalanceNewValue &&
    maxBalanceNewValue <= Number(cardLimit?.CardLimitAmount);

  const getProgressBarColor = () => {
    if (progressBarValue < 5) return EProgressBar.CRITICAL;
    else if (progressBarValue < 25) return EProgressBar.LESS;
    else return EProgressBar.SUFFICIENTLY;
  };

  const { mutate: updateCardMaxBalance, isLoading: loadingUpdateCardMaxBalance } =
    CardControl.useUpdateCardControlLimit({
      onSuccess({ data }) {
        dispatch(setShownCardLimit({ ...cardLimit, OwnerCardLimitAmount: data.CardLimitAmount }));
        SuccessSnackbar('Card Limit has been changed');
        onClose();
      },
      onError(error: any) {
        ErrorSnackbar(error?.message);
      },
    });

  function handleOnClick() {
    const cardMaximumBalanceData: TUpdateControlLimitData = {
      headers: {
        cardId: cardShown?.Id,
        limitType: 'BalanceMaxAmount',
      },
      body: {
        Enabled: true,
        value: maxBalanceNewValue,
      },
    };
    updateCardMaxBalance(cardMaximumBalanceData);
  }

  const handleMaxBalanceChange: React.ChangeEventHandler<HTMLInputElement> = e => {
    const inputValue = +e.currentTarget.value;

    if (inputValue <= cardLimit?.CardLimitAmount) {
      setMaxBalanceInput(inputValue);
      setMaxBalanceNewValue(inputValue);
    }
  };

  return (
    <Drawer isOpen={isOpen} onDimmerClick={onDimmerClick}>
      <div className="py-10 text-white">
        <Icon name="cross" onClick={onClose} className="ml-auto cursor-pointer" />
        <H2>Change Max balance limit</H2>
        <P className="mt-2">
          {cardType} *{cardShownLastFourDigits} {cardHolderName}
        </P>
        <div className="mt-8 flex justify-between text-xs text-gray-dark">
          <P xsmall>Current balance</P>
          <P xsmall>Maximum balance</P>
        </div>
        <div className="mt-0.5 flex justify-between text-white">
          <P className="flex items-center">{currentBalance}</P>
          <P className="flex items-center">{ownerMaximumBalance}</P>
        </div>
        <CardsLimitProgressBar
          length={isMobile ? EProgressLength.FULL : EProgressLength.SHORT}
          progress={progressBarValue}
          className="mt-4 mb-6"
          state={getProgressBarColor()}
        />
        <Input
          width="full-width"
          title="Max balance limit"
          type="number"
          max={cardLimit?.CardLimitAmount}
          placeholder="Please Enter Max balance limit"
          autoComplete="off"
          value={maxBalanceInput.toString()}
          endLabel={cardLimit?.CurrencyCode}
          endLabelClassName={`${maxBalanceNewValue > 0 ? 'text-soft-white' : 'text-gray'}`}
          onChange={handleMaxBalanceChange}
        />
        <div className="mt-4 mb-12 flex items-center">
          <Icon
            name="mark"
            className={`${isMaxBalanceInRange ? 'text-primary-aqua-green' : 'text-white'}`}
          />
          <P className="ml-[18px] flex">
            Balance limit should not exceed
            <span className="ml-4 flex items-center">{cardMaximumBalance}</span>
          </P>
        </div>
        <Button
          size="large"
          variant="primary"
          fullWidth
          disabled={!isMaxBalanceInRange || loadingUpdateCardMaxBalance}
          onClick={handleOnClick}>
          Save
        </Button>
      </div>
    </Drawer>
  );
};

export default ChangeMaxBalanceLimitDrawer;
