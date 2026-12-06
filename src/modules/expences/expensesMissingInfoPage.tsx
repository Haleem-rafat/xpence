import { Button, H3 } from 'components';
import { ROUTES } from 'enums/routes';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { useAppDispatch, useAppSelector } from 'hooks';
import {
  selectAllCompanyCardTransactions,
  setAllCompanyCardTransaction,
} from 'modules/expences/_store/expencesSlice';
import { Expenses } from './_api';

import ExpensesTable from './_components/expencesActivity/ExpensesTable';
import TransactionDetailsDrawer from './_components/transactionDrawer/transactionDetailsDrawer';
import { ETransactionsFilter } from './_store/expencesSlice.types';
import { getFilteredTransactions } from './_api/expencesApi';

const ExpensesMissingInfo = () => {
  const PAGE_SIZE = 25;
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const companyTransactions = useAppSelector(selectAllCompanyCardTransactions);

  const [currentPage, setCurrentpage] = useState(1);
  const [isTransactionDetailsOpen, setIsTransactionDetailsOpen] = useState<boolean>(false);

  const { isFetching: loadingTransactions } = Expenses.useGetFilteredTransactions(
    { filter: ETransactionsFilter.WITHOUT_NOTE_AND_RECEIPT, page: 1, pageSize: PAGE_SIZE },
    {
      onSuccess(data) {
        dispatch(setAllCompanyCardTransaction(data));
      },
    },
  );

  return (
    <div className="flex h-full flex-col gap-4 p-5">
      <h1 className="text-4xl font-bold">Missing information</h1>
      <div className="-ml-4">
        <Button
          size="small"
          startIcon="arrow-left"
          variant="primary"
          onClick={() => {
            navigate(ROUTES.EXPENCES);
          }}>
          Go back to Expenses
        </Button>
      </div>
      <H3>Cards transactions without notes and receipts</H3>
      <ExpensesTable
        openTransactionDetailsDrawer={() => setIsTransactionDetailsOpen(true)}
        list={companyTransactions.Results}
        totalCount={companyTransactions.RowCount}
        currentPage={currentPage}
        pageSize={PAGE_SIZE}
        loading={loadingTransactions}
        onLoadTransactions={pageParams =>
          getFilteredTransactions({
            filter: ETransactionsFilter.WITHOUT_NOTE_AND_RECEIPT,
            ...pageParams,
          })
        }
        onSetCurrentPage={setCurrentpage}
      />
      <TransactionDetailsDrawer
        isOpen={isTransactionDetailsOpen}
        onClose={() => setIsTransactionDetailsOpen(false)}
        onDimmerClick={() => setIsTransactionDetailsOpen(false)}
      />
    </div>
  );
};

export default ExpensesMissingInfo;
