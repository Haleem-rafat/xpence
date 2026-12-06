import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from 'hooks';
import classNames from 'classnames';
/* utils */
import { ECardState, ECardType } from 'enums/cardStateEnums';
import { TCard, TFreezeCardBody } from 'modules/cards/_api/cards/cards.types';
import {
  selectAllUserCardsById,
  selectCardShown,
  selectShownCardLimit,
  setCardShown,
  setUserCardsById,
} from 'modules/cards/_store/userCardsSlice';
import { getCardBalance } from 'modules/cards/_utils';
import { getBgWhenCardHiddenClassName, isFrozenCard } from 'utils/cardStateUtils';
import { formatCurrency } from 'utils/numberUtils';
/* components */
import { Cards } from 'modules/cards/_api/cards';
import { ErrorSnackbar } from 'components/snackBar';
import { Button, CardsLimit, CardsLimitProps, Icon, P, Toggle } from 'components';

import 'components/cards/assets/css/card-styles.css';
import SliderButton from 'components/cardSlider/SliderButton';

interface CardsWhenHiddenProps {
  totalNumber: CardsLimitProps['totalNumber'];
  cardType: ECardType;
  cardNumber: string;
  cardState: ECardState;
  cardName: string;
  CurrencyCode: string;
  setIsDrawerOpen: (value: React.SetStateAction<boolean>) => void | undefined;
  onSetIsActivateCardDrawerOpen: (value: React.SetStateAction<boolean>) => void | undefined;
  onClick: (page: number) => void;
  page: number;
  direction: number;
  paginate: (direction: number) => number;
}

const CardsWhenHidden: React.FC<CardsWhenHiddenProps> = ({
  totalNumber,
  cardType,
  cardNumber,
  cardState,
  cardName,
  CurrencyCode,
  setIsDrawerOpen,
  onSetIsActivateCardDrawerOpen,
  onClick,
  page,
  direction,
  paginate,
}) => {
  const [isCardFrozen, setIsCardFrozen] = useState(false);
  const shownCard = useAppSelector(selectCardShown);
  const allUserCards = useAppSelector(selectAllUserCardsById);
  const cardLimit = useAppSelector(selectShownCardLimit);
  const dispatch = useAppDispatch();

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

  const { id } = useParams();

  const toggleFreezeCard = (checked: boolean) => {
    const request: TFreezeCardBody = {
      body: {
        FreezeOn: checked,
        UserId: id,
      },
      params: {
        cardId: shownCard?.Id,
      },
    };
    mutatePostFreezeCard(request);
  };

  const changeCardFreezeState = (state: boolean) => {
    if (!updatingFreezeState) {
      setIsCardFrozen(!isCardFrozen);
      toggleFreezeCard(state);
    }
  };

  const balance = formatCurrency(totalNumber, CurrencyCode);
  const [balanceFixed, balanceDecimal] = balance.split('.');

  useEffect(() => {
    setIsCardFrozen(isFrozenCard(shownCard?.CardStatus));
  }, [shownCard]);

  const activeCardRender = () => {
    const limitAmount = cardLimit?.OwnerCardLimitAmount || 0;
    const cardBalance = getCardBalance(shownCard?.Id, allUserCards) || 0;

    const amount = limitAmount - cardBalance;
    const progress = (cardBalance / limitAmount) * 100;

    return (
      <div
        className={classNames(
          'relative h-[145px] w-full flex-col p-3 tablet:h-[131px] tablet:flex-row desktop:px-16',
          'flex justify-between rounded-lg text-white tablet:items-center',
          {
            'bg-gray': cardState === ECardState.BLOCKED,
            [getBgWhenCardHiddenClassName(cardType, cardState)]: true,
          },
        )}>
        <div className="absolute inset-0 -z-10 flex flex-row items-center justify-between p-6">
          <SliderButton
            key="left-arrow"
            onClick={() => {
              onClick(paginate(-1));
            }}
            className={`z-10 h-7 w-7 !p-1 opacity-70`}>
            <Icon name="arrow-left" className="text-current" />
          </SliderButton>
          <SliderButton
            key="right-arrow"
            onClick={() => {
              onClick(paginate(1));
            }}
            className={`z-10 h-7 w-7 !p-1`}>
            <Icon name="arrow-right" className="text-current" />
          </SliderButton>
        </div>
        <div className="flex items-center gap-2 desktop:gap-4">
          <Icon
            name="xpence-card"
            className="h-[30px] w-14 fill-white tablet:h-[60px]"
            size="large"
          />
          <div className="flex w-full flex-row justify-between gap-2 tablet:flex-col">
            <P className="font-bold">
              {cardName} {cardNumber} balance
            </P>
            <span className="flex items-baseline">
              <h1 className="text-4xl font-bold">{balanceFixed + '.'}</h1>
              <P xsmall>{balanceDecimal}</P>
            </span>
          </div>
        </div>
        <div
          className={classNames({
            hidden: cardState === ECardState.FROZEN,
          })}>
          <CardsLimit
            currencyCode={shownCard?.CurrencyCode}
            amount={amount}
            progress={progress}
            disabled={cardState === ECardState.BLOCKED}
            totalNumber={cardLimit?.OwnerCardLimitAmount || 0}
            long
            onDarkBackground={true}
            onBtnClick={() => setIsDrawerOpen(true)}
          />
        </div>
      </div>
    );
  };

  const inactiveCardRender = () => (
    <div className="flex  h-[131px] w-full items-center justify-between rounded-lg bg-primary-purple-active p-6 text-white">
      <div className="flex items-center">
        <Icon name="xpence-card" className=" h-[60px] w-14 fill-white" />
        <div className="ml-7 flex-col ">
          <P className="font-bold">
            {cardName} Inactive {cardNumber}
          </P>
        </div>
      </div>
      <Button
        variant="primary"
        size="medium"
        startIcon="power"
        className="bg-primary-purple py-2 active:bg-primary-purple"
        onClick={() => onSetIsActivateCardDrawerOpen(true)}>
        Activate card
      </Button>
    </div>
  );

  return cardState === ECardState.INACTIVE ? inactiveCardRender() : activeCardRender();
};

export default CardsWhenHidden;
