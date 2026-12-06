import { useEffect } from 'react';
import { Tabs } from 'components';
import { useAppDispatch } from 'hooks';
import { AccountAPI } from 'modules/account/_api';
import { setAccountWallets } from 'modules/account/_store/accountSlice';
import PageContainer from 'components/pageLayout/PageContainer';
import PageBody from 'components/pageLayout/PageBody';
import { Expenses } from './_api';
import ExpensesActivity from './_components/expencesActivity/ExpensesActivity';
import TopUpRequests from './_components/TopUpRequests/TopUpRequests';
import {
  clearAllCompanyTransactions,
  setFilteredTransactionsCount,
  setTopUpRequests,
} from './_store/expencesSlice';

const panes = [
  {
    title: 'Activity',
    key: 'activity',
    component: <ExpensesActivity />,
  },
  {
    title: 'Requests',
    key: 'requests',
    component: <TopUpRequests />,
  },
];

const ExpensesPage = () => {
  const dispatch = useAppDispatch();

  // Get account wallets and set in store
  AccountAPI.useGetWallets({
    onSuccess(data) {
      dispatch(setAccountWallets(data.Results));
    },
  });

  Expenses.useGetTopUpRequests({
    onSuccess({ data }) {
      dispatch(setTopUpRequests(data));
    },
  });

  Expenses.useGetFilteredTransactionsCount({
    onSuccess(data) {
      dispatch(setFilteredTransactionsCount(data));
    },
  });

  useEffect(() => {
    // Cleanup
    return () => {
      dispatch(clearAllCompanyTransactions());
    };
  }, []);

  return (
    <PageContainer title="Expenses">
      <PageBody>
        <Tabs type="basic" panes={panes} />
      </PageBody>
    </PageContainer>
  );
};

export default ExpensesPage;
