import { Button, Drawer, MiniDashboard, NewCard, Tabs } from 'components';
import PageBody from 'components/pageLayout/PageBody';
import PageContainer from 'components/pageLayout/PageContainer';
import { useAppDispatch, useAppSelector } from 'hooks';
import { hasFeature } from 'modules/app/_store/appSlice';
import { Cards } from 'modules/cards/_api/cards';
import { CardsList } from 'modules/cards/_components/CardsList';
import { resetInviteForm, selectInviteForm } from 'modules/teams/_store/teamsSlice';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { EFeature } from 'shared/types';
import AddEmployeeDrawer from './_components/Drawers/AddEmployeeDrawer';
import { CardLoader } from './_components/Loaders/cardLoader';
import {
  clearCardsSummary,
  selectAllBusinessCards,
  selectCardsSummary,
  selectTeamCards,
  selectUserCards,
  setAllBusinessCards,
  setCardsSummary,
  setTeamCards,
  setUserCards,
} from './_store/cardsSlice';

export enum ECardsTabs {
  ALL_CARDS = 'allCards',
  MY_CARDS = 'myCards',
  TEAM_CARDS = 'teamCards',
}

export const CardsPage = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [currencyCode, setCurrencyCode] = useState<string>('');
  const [currentPage, setCurrentpage] = useState(0);
  const inviteForm = useAppSelector(selectInviteForm);
  const userHasFeature = useAppSelector(hasFeature);

  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { isFetching: cardsSummaryLoading } = Cards.useGetCardsSummary({
    onSuccess(data) {
      dispatch(setCardsSummary(data));
    },
    enabled: !userHasFeature(EFeature.ONBOARDINGCARDS),
  });

  const cardsSummary = useAppSelector(selectCardsSummary).CardsSummary;
  const allCardsCount = cardsSummary.TotalCardsCount;
  const userCardsCount = cardsSummary.OwnerCardsCount;
  const teamCardsCount = allCardsCount - userCardsCount;

  const allCardsBalance = cardsSummary.TotalBalance;
  const userCardsBalance = cardsSummary.OwnerBalance;
  const teamCardsBalance = allCardsBalance - userCardsBalance;

  const allCardsList = useAppSelector(selectAllBusinessCards);
  const userCardsList = useAppSelector(selectUserCards);
  const teamCardsList = useAppSelector(selectTeamCards);

  const openedTab: ECardsTabs = location?.state?.openedCardsTab;

  const panes = [
    {
      title: `All cards (${allCardsCount})`,
      key: 'allCards',
      component: (
        <CardsList
          list={allCardsList}
          allCardsList={allCardsList}
          totalCount={allCardsCount}
          currentPage={currentPage}
          onSetCurrentPage={setCurrentpage}
        />
      ),
    },
    {
      title: `My cards (${userCardsCount})`,
      key: 'myCards',
      component: (
        <CardsList
          expandFirstRow
          list={userCardsList}
          allCardsList={allCardsList}
          totalCount={userCardsCount}
          currentPage={currentPage}
          onSetCurrentPage={setCurrentpage}
        />
      ),
    },
    {
      title: `Team member cards (${teamCardsCount})`,
      key: 'teamCards',
      component: (
        <CardsList
          list={teamCardsList}
          allCardsList={allCardsList}
          totalCount={teamCardsCount}
          currentPage={currentPage}
          onSetCurrentPage={setCurrentpage}
        />
      ),
    },
  ];

  const renderCardsInsights = () => {
    if (cardsSummaryLoading) {
      return [1, 2, 3].map((_, index) => {
        return <CardLoader key={index} />;
      });
    }

    return (
      <>
        <MiniDashboard
          amount={allCardsBalance}
          currencyCode={currencyCode}
          balanceTitle="All card's balance"
          horizontal
          icon="all-cards"
          numberOfCards={allCardsCount}
          title="All Cards"
        />
        <MiniDashboard
          amount={userCardsBalance}
          currencyCode={currencyCode}
          balanceTitle="My card's balance"
          horizontal
          icon="profile-nickname"
          numberOfCards={userCardsCount}
          title="My Cards"
        />
        <MiniDashboard
          amount={teamCardsBalance}
          currencyCode={currencyCode}
          balanceTitle="Team card's balance"
          horizontal
          icon="teams"
          numberOfCards={teamCardsCount}
          title="Team Cards"
        />
      </>
    );
  };

  // Cleanup function on unmount
  useEffect(() => {
    return () => {
      setCurrentpage(0);
      dispatch(setAllBusinessCards([]));
      dispatch(setUserCards([]));
      dispatch(setTeamCards([]));
      dispatch(clearCardsSummary());
    };
  }, []);

  useEffect(() => {
    if (!openedTab)
      navigate(location.pathname, { state: { openedCardsTab: ECardsTabs.ALL_CARDS } });
  }, [openedTab]);

  useEffect(() => {
    if (allCardsList.length > 0) setCurrencyCode(allCardsList[0].CurrencyCode);
  }, [allCardsList]);

  return (
    <PageContainer
      title="Cards"
      header={
        <div className="flex items-center gap-3">
          <Button
            startIcon="plus-square"
            variant="primary"
            size="medium"
            onClick={() => setIsDrawerOpen(true)}>
            New card
          </Button>
        </div>
      }>
      <div className="flex items-center gap-4 overflow-x-auto overflow-y-hidden py-6 px-2">
        {renderCardsInsights()}
      </div>

      <PageBody>
        <Tabs
          panes={panes}
          type="basic"
          currentSelectedTab={openedTab}
          onTabChange={tab => navigate(location.pathname, { state: { openedCardsTab: tab } })}
        />
      </PageBody>

      <Drawer isOpen={isDrawerOpen} onDimmerClick={() => setIsDrawerOpen(false)}>
        <NewCard onClose={() => setIsDrawerOpen(false)} />
      </Drawer>
      <AddEmployeeDrawer
        isOpen={inviteForm.isDrawerOpen}
        closeDrawerHandler={() => dispatch(resetInviteForm())}
      />
    </PageContainer>
  );
};
