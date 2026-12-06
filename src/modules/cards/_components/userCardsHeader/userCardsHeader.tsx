import React, { useState, useEffect } from 'react';
import moment from 'moment';
import { Avatar, Button, Card, CardSlider, H1, Icon, P, useCardSlider } from 'components';
import cls from 'classnames';
import { useAppSelector, useAppDispatch, useLocalStorage } from 'hooks';
import { cardStateMap, ECardState } from 'enums/cardStateEnums';
import { ROUTES } from 'enums/routes';
import {
  selectCardShown,
  selectAllUserCardsById,
  setCardShown,
  selectCardsPermissions,
} from 'modules/cards/_store/userCardsSlice';
import { showCardNumber } from 'helpers/cardNumber';
import { useNavigate, useParams } from 'react-router-dom';
import { TCard } from 'modules/cards/_api/cards/cards.types';

import CardsWhenHidden from 'modules/cards/_components/cardsWhenHidden';
import { CardSliderLoader } from 'modules/cards/_components/userCardsHeader/cardSliderLoader';
import { CardInfoLoader } from 'modules/cards/_components/userCardsHeader/cardInfoLoader';
import { ECardsTabs } from 'modules/cards/cardsPage';
import { isAllControlsAreActive } from 'modules/cards/_utils';

import AddMoneyDrawer from '../Drawers/AddMoneyDrawer/AddMoneyDrawer';
import InfoCardState from './infoCardState';
import ActivateCardDrawer from './drawers/activateCard/ActivateCardDrawer';
import OtherSettingsDrawer from './drawers/otherSettingsDrawer';
import ChangeMaxBalanceLimitDrawer from './drawers/changeMaxBalanceLimitDrawer';

/* styles */
import './userCardsHeaderStyle.css';
import classes from './userCardsHeader.module.css';

interface userCardsHerderProps {
  lastFourNumber: string;
  isScrolled: boolean;
  allCardNumber?: string;
  cvv?: string;
  isLoading?: boolean;
  isLoadingInfo?: boolean;
}

const UserCardsHeader: React.FC<userCardsHerderProps> = ({
  isScrolled,
  cvv,
  isLoading,
  isLoadingInfo,
}) => {
  const [cardNumberHidden, setCardNumberHidden] = useState(true);

  // TODO: after every member finishes his/her drawer in this page, we need to refactor these
  // three boolean values to something like a Factory design pattern or so.
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [isOtherSettingsDrawerOpen, setIsOtherSettingsDrawerOpen] = useState<boolean>(false);
  const [isActivateCardDrawerOpen, setIsActivateCardDrawerOpen] = useState<boolean>(false);
  const [isAddMoneyDrawerOpen, setIsAddMoneyDrawerOpen] = useState<boolean>(false);

  const dispatch = useAppDispatch();

  const shownCard = useAppSelector(selectCardShown);
  const allUserCards = useAppSelector(selectAllUserCardsById);

  const cardsPermissions = useAppSelector(selectCardsPermissions);

  const { id } = useParams();

  const [userId] = useLocalStorage('userId');

  const { ...SliderProps } = useCardSlider({
    total: allUserCards?.length || 1,
  });

  const navigate = useNavigate();
  const cardTabName: ECardsTabs = id === userId ? ECardsTabs.MY_CARDS : ECardsTabs.TEAM_CARDS;
  const isActiveOrFrozen =
    cardStateMap[shownCard?.CardStatus] === ECardState.ACTIVE ||
    cardStateMap[shownCard?.CardStatus] === ECardState.FROZEN;

  useEffect(() => {
    if (allUserCards && shownCard)
      SliderProps.setPage([
        allUserCards?.findIndex((card: TCard) => card?.Id === shownCard?.Id),
        0,
      ]);
  }, [allUserCards]);

  return (
    <>
      <div
        className={cls({
          'max-h-0 overflow-hidden': !isScrolled,
          'transition-in-small_card fixed top-0 right-0 left-[0px] z-40 mx-4 bg-white pt-5 dark:bg-secondary-space-blue desktop:left-[240px]':
            isScrolled,
        })}>
        <CardsWhenHidden
          {...SliderProps}
          onClick={(page: number) => {
            dispatch(setCardShown(allUserCards[page]));
          }}
          cardNumber={showCardNumber(shownCard?.CardNumber)}
          cardState={cardStateMap[shownCard?.CardStatus]}
          cardType={shownCard?.CardType}
          totalNumber={shownCard?.Balance}
          CurrencyCode={shownCard?.CurrencyCode}
          cardName={shownCard?.NickName || shownCard?.CardType}
          setIsDrawerOpen={setIsDrawerOpen}
          onSetIsActivateCardDrawerOpen={setIsActivateCardDrawerOpen}
        />
      </div>

      <div className={`${isScrolled ? 'transition-out' : 'transition-in'} flex flex-col gap-7`}>
        {/* avater ,title and back button */}
        <div>
          <div className="my-auto mb-2 flex gap-x-4 whitespace-nowrap px-2 pt-6">
            <Avatar name={shownCard?.FullName} size="medium" />
            <H1>{shownCard?.FullName}</H1>
          </div>
          <Button
            size="small"
            startIcon="arrow-left"
            variant="primary"
            onClick={() => {
              navigate(ROUTES.CARDS, {
                state: { openedCardsTab: cardTabName },
              });
            }}>
            {id === userId ? 'Go back to My cards ' : 'Go back to Team member cards '}
          </Button>
        </div>

        <div className={cls('gap-x-8', classes.header_container)}>
          {/* left section Card slider */}
          <div className={cls('flex justify-center', classes.slider_container)}>
            {isLoading ? (
              <CardSliderLoader />
            ) : (
              <div className="mx-8 mr-8 w-64">
                <CardSlider
                  onChange={() => {
                    setCardNumberHidden(true);
                  }}
                  items={allUserCards.map((userCard: TCard) => ({
                    component: () => {
                      const cardState = cardStateMap[userCard.CardStatus];
                      return (
                        <Card
                          holderName={userCard.FullName}
                          cardState={cardState}
                          cardType={userCard?.CardType}
                          balance={userCard.Balance}
                          currency={userCard.CurrencyCode}
                          cardName={userCard?.NickName || userCard.CardType}
                          cardNumber={showCardNumber(userCard.CardNumber)}
                          size="medium"
                          CardNumberHidden={cardNumberHidden}
                          cvv={cvv}
                          expiry={moment(userCard?.CardExpireDate).format('MM/YY')}
                        />
                      );
                    },
                    key: `${userCard?.Id}`,
                    value: `${userCard?.Id}`,
                  }))}
                  {...SliderProps}
                  onClick={(page: number) => {
                    dispatch(setCardShown(allUserCards[page]));
                  }}
                  showPage={false}
                />
              </div>
            )}
          </div>
          <div className={classes.info_container}>
            {/* right section Current balance and card limit */}
            {isLoading || isLoadingInfo ? (
              <CardInfoLoader />
            ) : (
              <InfoCardState
                cardStateDetails={cardStateMap[shownCard?.CardStatus]}
                onSetIsDrawerOpen={setIsDrawerOpen}
                onSetIsOtherSettingsDrawerOpen={setIsOtherSettingsDrawerOpen}
                onSetIsActivateCardDrawerOpen={setIsActivateCardDrawerOpen}
                onSetIsAddMoneyDrawerOpen={setIsAddMoneyDrawerOpen}
              />
            )}
          </div>
          {isLoading || (
            <div className={cls(classes.counter_container)}>
              <P
                small
                className={cls(
                  'mt-4 flex items-center justify-center text-primary-purple-active dark:text-gray',
                  {
                    hidden: false,
                  },
                )}>
                <span className="mb-0.5 text-base font-bold text-primary-purple dark:text-white">
                  {`${SliderProps.page + 1} `}
                </span>
                <span className="text-sm">{`/${allUserCards.length}`}</span>
              </P>
            </div>
          )}
          {/* Cards controls  */}
          {!isAllControlsAreActive(cardsPermissions, shownCard?.CardType) && (
            <div
              className={cls('mt-1', classes['active-card-state_container'], {
                'flex items-center justify-center gap-x-3 text-center': isActiveOrFrozen,
                hidden: !isActiveOrFrozen,
              })}>
              <Icon name="danger-circle" className="text-primary-purple-active dark:text-white" />
              <P className="flex whitespace-nowrap pt-0.5 font-medium text-primary-purple-active dark:text-white">
                Cards controls are Active
              </P>
            </div>
          )}
        </div>
      </div>

      <ChangeMaxBalanceLimitDrawer
        isOpen={isDrawerOpen}
        onDimmerClick={() => setIsDrawerOpen(false)}
        onClose={() => setIsDrawerOpen(false)}
      />
      <OtherSettingsDrawer
        isOpen={isOtherSettingsDrawerOpen}
        onDimmerClick={() => setIsOtherSettingsDrawerOpen(false)}
        onClose={() => setIsOtherSettingsDrawerOpen(false)}
      />
      <ActivateCardDrawer
        isOpen={isActivateCardDrawerOpen}
        onDimmerClick={() => setIsActivateCardDrawerOpen(false)}
        onClose={() => setIsActivateCardDrawerOpen(false)}
      />
      <AddMoneyDrawer
        isOpen={isAddMoneyDrawerOpen}
        onDimmerClick={() => setIsAddMoneyDrawerOpen(false)}
        onClose={() => setIsAddMoneyDrawerOpen(false)}
      />
    </>
  );
};

export default UserCardsHeader;
