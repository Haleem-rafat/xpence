import { Fragment, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

/* selectors */
import { selectCardShown } from 'modules/cards/_store/userCardsSlice';

/* components */
import { Cards } from 'modules/cards/_api/cards';
import TransactionDetailsDrawer from 'modules/expences/_components/transactionDrawer/transactionDetailsDrawer';
import {
  clearAllCompanyTransactions,
  selectAllCompanyCardTransactions,
  setAllCompanyCardTransaction,
} from 'modules/expences/_store/expencesSlice';

/* hooks */
import { useAppDispatch, useAppSelector, useLocalStorage } from 'hooks';
import {
  getTeamMemberCardTransactions,
  getUserCardTransactions,
} from 'modules/cards/_api/cards/cardsApis';
import CardTransactionsTable from './CardTransactionsTable';

const CardTransactions = () => {
  const PAGE_SIZE = 10;
  const dispatch = useAppDispatch();
  const cardShown = useAppSelector(selectCardShown);

  const [currentPage, setCurrentpage] = useState(1);
  const [isTransactionDetailsOpen, setIsTransactionDetailsOpen] = useState<boolean>(false);

  const params = useParams();
  const [storedUserId] = useLocalStorage('userId');
  const cardId = cardShown?.Id;
  const userId = params?.id || '';

  const companyTransactions = useAppSelector(selectAllCompanyCardTransactions);

  const { isFetching: userTransactionsLoading, refetch: refetchUserTransactions } =
    Cards.useGetUserCardTransactions(
      { cardId, page: 1, pageSize: PAGE_SIZE },
      {
        onSuccess(data) {
          dispatch(setAllCompanyCardTransaction(data?.data));
        },
        enabled: false,
      },
    );

  const { isFetching: teamMemberTransactionsLoading, refetch: refetchTeamMemberTransactions } =
    Cards.useGetTeamMemberCardTransactions(
      { cardId, userId, page: 1, pageSize: PAGE_SIZE },
      {
        onSuccess(data) {
          dispatch(setAllCompanyCardTransaction(data?.data));
        },
        enabled: false,
      },
    );

  const refetchCardTransactions = () => {
    if (userId && userId !== storedUserId) {
      refetchTeamMemberTransactions();
    } else {
      refetchUserTransactions();
    }
  };

  const loadTransactions = (pageParams: { page: number; pageSize: number }) => {
    if (userId && userId !== storedUserId) {
      return getTeamMemberCardTransactions({ cardId, userId, ...pageParams });
    } else {
      return getUserCardTransactions({ cardId, ...pageParams });
    }
  };

  useEffect(() => {
    refetchCardTransactions();

    return () => {
      setCurrentpage(1);
      dispatch(clearAllCompanyTransactions());
    };
  }, [userId, cardShown]);

  return (
    <>
      <CardTransactionsTable
        openTransactionDetailsDrawer={() => setIsTransactionDetailsOpen(true)}
        list={companyTransactions.Results}
        totalCount={companyTransactions.RowCount}
        currentPage={currentPage}
        pageSize={PAGE_SIZE}
        loading={userTransactionsLoading || teamMemberTransactionsLoading}
        onLoadTransactions={loadTransactions}
        onSetCurrentPage={setCurrentpage}
      />
      <TransactionDetailsDrawer
        isOpen={isTransactionDetailsOpen}
        onClose={() => setIsTransactionDetailsOpen(false)}
        onDimmerClick={() => setIsTransactionDetailsOpen(false)}
      />
    </>
  );
};

export default CardTransactions;
