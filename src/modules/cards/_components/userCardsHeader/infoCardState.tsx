import { useAppDispatch, useAppSelector, useLocalStorage } from 'hooks';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
/* utils */
import { ECardState } from 'enums/cardStateEnums';
import { BalanceFormatter } from 'helpers/balanceFormatter';
import { TCard, TFreezeCardBody } from 'modules/cards/_api/cards/cards.types';
import { isFrozenCard } from 'utils/cardStateUtils';
import { getCardBalance } from 'utils/cardUtils';
/* store  */
import {
  selectAllUserCardsById,
  selectCardLimitLoading,
  selectCardShown,
  selectShownCardLimit,
  setCardShown,
  setUserCardsById,
} from 'modules/cards/_store/userCardsSlice';
/* components */
import { Button, CardsLimit, H1, H2, P, Toggle } from 'components';
import { ErrorSnackbar } from 'components/snackBar';
import { Cards } from 'modules/cards/_api/cards';

interface InfoCardStateProps {
  cardStateDetails: string | undefined;
  onSetIsDrawerOpen: (value: React.SetStateAction<boolean>) => void | undefined;
  onSetIsOtherSettingsDrawerOpen: (value: React.SetStateAction<boolean>) => void | undefined;
  onSetIsActivateCardDrawerOpen: (value: React.SetStateAction<boolean>) => void | undefined;
  onSetIsAddMoneyDrawerOpen: (value: React.SetStateAction<boolean>) => void | undefined;
}

const InfoCardState: React.FC<InfoCardStateProps> = ({
  cardStateDetails,
  onSetIsDrawerOpen,
  onSetIsActivateCardDrawerOpen,
  onSetIsOtherSettingsDrawerOpen,
  onSetIsAddMoneyDrawerOpen,
}) => {
  const dispatch = useAppDispatch();
  const { id: paramsId } = useParams();
  const [userId] = useLocalStorage('userId');

  const shownCard = useAppSelector(selectCardShown);
  const cardLimitLoading = useAppSelector(selectCardLimitLoading);
  const cardLimit = useAppSelector(selectShownCardLimit);
  const allUserCards = useAppSelector(selectAllUserCardsById);

  const [isCardFrozen, setIsCardFrozen] = useState(false);

  const isSelfCard = userId === paramsId;

  const toggleFreezeCard = (checked: boolean) => {
    const request: TFreezeCardBody = {
      body: {
        FreezeOn: checked,
        UserId: paramsId,
      },
      params: {
        cardId: shownCard?.Id,
      },
    };
    mutatePostFreezeCard(request);
  };

  const { mutate: mutatePostFreezeCard, isLoading: updatingFreezeState } = Cards.usePostFreezeCard({
    onSuccess({ data }) {
      dispatch(setUserCardsById(data));
      dispatch(setCardShown(data.find((card: TCard) => card?.Id === shownCard?.Id)));
    },
    onError(error: any) {
      setIsCardFrozen(isFrozenCard(shownCard?.CardStatus));
      ErrorSnackbar(error?.message);
    },
  });

  // calculations
  const totalNumberCardLimit = cardLimit?.OwnerCardLimitAmount || 0;
  const ownerCardBalance = getCardBalance(shownCard?.Id, allUserCards) || 0;

  const amountCardLimit = Math.abs(totalNumberCardLimit - ownerCardBalance);
  const progressCardLimit = (ownerCardBalance / totalNumberCardLimit) * 100;

  const changeCardFreezeState = (state: boolean) => {
    if (!updatingFreezeState) {
      setIsCardFrozen(!isCardFrozen);
      toggleFreezeCard(state);
    }
  };

  /* states components */
  const inactiveCardRender = () => (
    <div className="mt-12">
      <H2>Activate card</H2>
      <P className="pt-2 pb-12">
        Once you receive your Xpence card, you can <br></br>activate it and start using it.
      </P>
      {isSelfCard && (
        <Button
          variant="primary"
          size="medium"
          startIcon="power"
          className="py-2"
          onClick={() => onSetIsActivateCardDrawerOpen(true)}>
          Activate card
        </Button>
      )}
    </div>
  );

  const blockedCardRender = () => (
    <div className="w-full text-secondary-space-blue/40">
      <div>
        <P className="font-medium">Current balance</P>
        <P className="flex items-end font-bold">
          <BalanceFormatter
            value={shownCard?.Balance}
            currencyCode={shownCard?.CurrencyCode}
            fixedComponent={children => <H1 children={children} />}
            decimalComponent={children => <P medium semibold children={children} />}
          />
        </P>
      </div>
      {/* toggle */}
      <div className="flex pt-4">
        <P regular small className="pr-3 pt-1">
          Frozen
        </P>
        <div className="pt-1">
          <Toggle
            disabled
            defaultChecked={isCardFrozen}
            checked={isFrozenCard(shownCard?.CardStatus)}
          />
        </div>
        <P medium className="pl-6 pt-0.5">
          Card state:
        </P>
        <P medium className=" pl-0.5 pt-0.5">
          {isFrozenCard(shownCard?.CardStatus) ? 'Frozen' : 'Active'}
        </P>
      </div>
      {cardLimitLoading ? (
        <div>loading..</div>
      ) : (
        <div className="pt-9">
          <CardsLimit
            currencyCode={shownCard?.CurrencyCode}
            amount={amountCardLimit}
            progress={progressCardLimit}
            totalNumber={totalNumberCardLimit}
            disabled={true}
            long
            onDarkBackground={false}
          />
        </div>
      )}
      {/* three buttons dynamic */}
      <div className="flex flex-col gap-x-6 gap-y-2 sm:flex-row">
        <Button
          startIcon="plus-square"
          size="medium"
          variant="primary"
          disabled
          onClick={() => onSetIsAddMoneyDrawerOpen(true)}>
          Add money
        </Button>

        {/* Show card details with sensetive data is to be added later on.

         {isSelfCard && (
          <Button
            className="bg-gray-dark hover:bg-gray-dark active:bg-gray-dark"
            size="medium"
            variant="secondary"
            startIcon={cardNumberHidden ? 'show' : 'copy'}
            onClick={() => setCardNumberHidden(!cardNumberHidden)}>
            {cardNumberHidden ? 'Show card details' : ' Copy card details'}
          </Button>
        )} */}

        <Button
          startIcon="additional-settings"
          size="medium"
          variant="secondary"
          color="white"
          disabled>
          Other settings
        </Button>
      </div>
    </div>
  );

  const activeOrFrozenCardRender = () => (
    <>
      <div className="flex flex-col gap-3">
        <P className="font-medium">Current balance</P>
        <P className="flex items-end font-bold">
          <BalanceFormatter
            value={shownCard?.Balance}
            currencyCode={shownCard?.CurrencyCode}
            fixedComponent={children => <H1>{children}</H1>}
            decimalComponent={children => (
              <P medium semibold className="self-end">
                {children}
              </P>
            )}
          />
        </P>
        <div className="flex flex-row items-center">
          <P regular small>
            Freeze
          </P>
          <div className="ml-3 flex w-[75px] flex-row items-center">
            <Toggle
              defaultChecked={isCardFrozen}
              checked={isCardFrozen}
              onChange={e => changeCardFreezeState(e.currentTarget.checked)}
            />
          </div>
          <P medium className="ml-6">
            Card state: {isFrozenCard(shownCard?.CardStatus) ? 'Frozen' : 'Active'}
          </P>
        </div>
      </div>
      {/* toggle */}

      {cardLimitLoading ? (
        <div>loading..</div>
      ) : (
        <>
          <CardsLimit
            currencyCode={shownCard?.CurrencyCode}
            amount={amountCardLimit}
            progress={progressCardLimit}
            totalNumber={totalNumberCardLimit}
            long
            onDarkBackground={false}
            onBtnClick={() => onSetIsDrawerOpen(true)}
          />
        </>
      )}
      {/* three buttons dynamic */}
      <div className="flex flex-col gap-x-6 gap-y-2 sm:flex-row">
        <Button
          startIcon="plus-square"
          size="medium"
          variant="primary"
          onClick={() => onSetIsAddMoneyDrawerOpen(true)}>
          Add money
        </Button>

        {/* Show card details with sensetive data is to be added later on.
        
        {isSelfCard && (
          <Button
            size="medium"
            variant="secondary"
            startIcon={cardNumberHidden ? 'show' : 'copy'}
            onClick={() => setCardNumberHidden(!cardNumberHidden)}>
            {cardNumberHidden ? 'Show card details' : ' Copy card details'}
          </Button>
        )} */}

        <Button
          startIcon="additional-settings"
          size="medium"
          variant="secondary"
          onClick={() => onSetIsOtherSettingsDrawerOpen(true)}>
          Other settings
        </Button>
      </div>
    </>
  );

  /* render components */
  useEffect(() => {
    setIsCardFrozen(isFrozenCard(shownCard?.CardStatus));
  }, [shownCard]);

  return (
    <CardInfoContainer>
      {(cardStateDetails === ECardState.ACTIVE || cardStateDetails === ECardState.FROZEN) &&
        activeOrFrozenCardRender()}
      {cardStateDetails === ECardState.INACTIVE && inactiveCardRender()}
      {cardStateDetails === ECardState.BLOCKED && blockedCardRender()}
    </CardInfoContainer>
  );
};

export default InfoCardState;

export const CardInfoContainer: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="flex h-full flex-col justify-between gap-2">{children}</div>
);
