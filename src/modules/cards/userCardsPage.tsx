import { breakpoint } from 'constants/breakpoints';
import {
  useAppDispatch,
  useAppSelector,
  useWindowScroll,
  useLocalStorage,
  useMediaQuery,
} from 'hooks';
import { useEffect, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';

/* components */
import { CategoryControlLimit, SpendAnalytics, Tabs, TransactionsControlLimit } from 'components';
import { Cards } from 'modules/cards/_api/cards';
import { TCard, TCardLimit, TTeamMemberCard } from 'modules/cards/_api/cards/cards.types';
import { ControlLoader } from 'modules/cards/_components/userCardsHeader/controlLoader';
import UserCardsHeader from 'modules/cards/_components/userCardsHeader/userCardsHeader';

/* store */
import { setAccountWallets } from 'modules/account/_store/accountSlice';
import { isCardInactive } from 'utils/cardStateUtils';
import { AccountAPI } from 'modules/account/_api';
import classNames from 'classnames';
import { selectCardsLoading } from './_store/cardsSlice';
import {
  selectAllUserCardsByIdLoading,
  selectCardLimitLoading,
  selectCardShown,
  selectToggleLoading,
  setCardLimitLoading,
  setCardShown,
  setShownCardLimit,
  setUserCardsById,
  setUserCardsByIdLoading,
} from './_store/userCardsSlice';

export enum EUserCardsPageTab {
  CARD_CONTROLS = 'cardControls',
  CATEGORY_CONTROLS = 'categoryControls',
  SPENDING = 'spending',
}

const UserCardsPage = () => {
  /* hooks */
  const isMobile = useMediaQuery(breakpoint.mobile, breakpoint.tablet);
  const isTablet = useMediaQuery(breakpoint.tablet, 768);
  const { isScrolled } = useWindowScroll(isMobile ? 850 : isTablet ? 800 : 560);
  const location = useLocation();
  const params = useParams();
  const [storedUserId] = useLocalStorage('userId');

  /* component states */
  const [isGrayedOut, setIsGrayedOut] = useState<boolean>(false);
  const [cardLimit, setCardLimit] = useState<TCardLimit>();
  const [cards, setCards] = useState<TCard[] | TTeamMemberCard[]>([]);
  const [selectedTab, setSelectedTab] = useState(
    location?.state?.sectionKey || EUserCardsPageTab.CARD_CONTROLS,
  );

  /* store */
  const dispatch = useAppDispatch();
  const cardShown = useAppSelector(selectCardShown);
  const isAllUserCardsLoading = useAppSelector(selectAllUserCardsByIdLoading);
  const isSelectedCardsLimitLoading = useAppSelector(selectCardLimitLoading);
  const isSelectCardsLoading = useAppSelector(selectCardsLoading);
  const isToggleLoading = useAppSelector(selectToggleLoading);

  /* constants */
  const userId: string | undefined = params?.id;
  const cardInactive: boolean = isCardInactive(cardShown?.CardStatus);
  const fixedHeader = isScrolled || selectedTab === EUserCardsPageTab.SPENDING;

  /* ***************** */
  /* component fetches */

  // Get account wallets and set in store
  AccountAPI.useGetWallets({
    onSuccess(data) {
      dispatch(setAccountWallets(data.Results));
    },
  });

  const { isLoading: loadingUserCards, refetch: refetchUserCards } = Cards.useGetUserCards({
    onSuccess(data) {
      setCards(data);
    },
    enabled: false,
  });

  const { isLoading: loadingTeamMemberCards, refetch: refetchTeamMemberCards } =
    Cards.useGetTeamMemberCards(userId as string, {
      onSuccess(data) {
        setCards(data);
      },
      enabled: false,
    });

  const { isLoading: loadingUserCardLimit, refetch: refetchUserCardLimit } =
    Cards.useGetUserCardLimit(cardShown?.Id, {
      onSuccess(data) {
        setCardLimit(data?.data);
      },
      enabled: false,
    });

  const { isLoading: loadingTeamMemberCardLimit, refetch: refetchTeamMemberCardLimit } =
    Cards.useGetTeamMemberCardLimit(cardShown?.Id, userId as string, {
      onSuccess(data) {
        setCardLimit(data?.data);
      },
      enabled: false,
    });

  /* ***************** */

  const renderCardControlsLoaders = () =>
    Array.from({ length: 5 }).map((_, index) => <ControlLoader key={index} />);

  const panes = [
    {
      title: 'Card controls',
      key: EUserCardsPageTab.CARD_CONTROLS,
      component: (
        <>
          {isSelectedCardsLimitLoading ? (
            renderCardControlsLoaders()
          ) : (
            <TransactionsControlLimit isGrayedOut={isGrayedOut} />
          )}
        </>
      ),
      disabled: isToggleLoading,
      isGrayedOut: isGrayedOut,
    },
    {
      title: 'Category controls',
      key: EUserCardsPageTab.CATEGORY_CONTROLS,
      component: (
        <>{isSelectedCardsLimitLoading ? renderCardControlsLoaders() : <CategoryControlLimit />}</>
      ),
      disabled: isToggleLoading,
      isGrayedOut: isGrayedOut,
    },
    {
      title: 'Spending',
      key: EUserCardsPageTab.SPENDING,
      component: <SpendAnalytics />,
      disabled: isToggleLoading,
      isGrayedOut: isGrayedOut,
    },
  ];

  /* ******************* */
  /* component lifecycle */

  useEffect(() => {
    return function () {
      dispatch(setUserCardsById([]));
    };
  }, []);

  useEffect(() => {
    if (userId) {
      if (userId === storedUserId) {
        refetchUserCards();
      } else {
        refetchTeamMemberCards();
      }
    }
  }, [userId]);

  useEffect(() => {
    if (cards) {
      dispatch(setUserCardsById(cards));
    }
  }, [cards]);

  useEffect(() => {
    if (cardShown?.Id && userId) {
      if (userId && userId !== storedUserId) {
        refetchTeamMemberCardLimit();
      } else {
        refetchUserCardLimit();
      }
    }
  }, [cardShown, userId]);

  useEffect(() => {
    if (cardLimit) {
      dispatch(setShownCardLimit(cardLimit));
    }
  }, [cardLimit]);

  useEffect(() => {
    if (cards?.length && !cardShown?.Id) {
      dispatch(
        setCardShown(
          cards[cards.findIndex(card => card?.Id === location?.state?.cardId)] || cards[0],
        ),
      );
    }
  }, [cards, cardShown, location]);

  useEffect(() => {
    if (cardShown?.Id) {
      setIsGrayedOut(
        cardShown?.CardStatus === 'Stolen' || cardShown?.CardStatus === 'StolenOrderedReplacement',
      );
    }
  }, [cardShown]);

  useEffect(() => {
    const loading = userId !== storedUserId ? loadingTeamMemberCards : loadingUserCards;
    dispatch(setUserCardsByIdLoading(loading));
  }, [loadingTeamMemberCards, loadingUserCards]);

  useEffect(() => {
    const loading = userId !== storedUserId ? loadingTeamMemberCardLimit : loadingUserCardLimit;
    dispatch(setCardLimitLoading(loading));
  }, [loadingTeamMemberCardLimit, loadingUserCardLimit]);

  /* ******************* */

  return (
    <div
      className={classNames('h-screen pt-2.5 desktop:ml-4', {
        'flex h-screen max-h-full flex-col gap-4 overflow-hidden p-4 dark:bg-secondary-space-blue dark:text-white':
          selectedTab === EUserCardsPageTab.SPENDING,
      })}>
      <UserCardsHeader
        allCardNumber={'1234123412341234'}
        lastFourNumber={'1111'}
        cvv={'123'}
        isScrolled={fixedHeader}
        isLoadingInfo={isSelectedCardsLimitLoading}
        isLoading={isSelectCardsLoading || isAllUserCardsLoading}
      />
      <div
        className={classNames({
          'flex h-full overflow-hidden': selectedTab === EUserCardsPageTab.SPENDING,
        })}>
        {!cardInactive && (
          <Tabs
            type="basic"
            panes={panes}
            isScrollable={true}
            isScrolled={isScrolled}
            currentSelectedTab={selectedTab}
            onTabChange={setSelectedTab}
          />
        )}
      </div>
    </div>
  );
};

export default UserCardsPage;
