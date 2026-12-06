import { breakpoint } from 'constants/breakpoints';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ClipLoader } from 'react-spinners';

import { useAppDispatch, useAppSelector, useMediaQuery } from 'hooks';
import { Button, H3, Icon } from 'components';
import { ROUTES } from 'enums/routes';

import generateActivityTransactionsHeader from 'helpers/transactions/filtersMapping';
import { Expenses } from 'modules/expences/_api';
import { getAllCompanyTransactions } from 'modules/expences/_api/expencesApi';
import {
  clearTransactionFilter,
  selectAllCompanyCardTransactions,
  selectFilteredTransactionsCount,
  selectFilterValues,
  setAllCompanyCardTransaction,
} from 'modules/expences/_store/expencesSlice';
import FiltersDrawer from 'modules/expences/_components/expencesActivity/filtersDrawer';
import TransactionDetailsDrawer from 'modules/expences/_components/transactionDrawer/transactionDetailsDrawer';
import { ETransactionType } from 'modules/expences/_store/expencesSlice.types';

import ExpensesTable from './ExpensesTable';

const ExpensesActivity = () => {
  const PAGE_SIZE = 50;
  const BREAK_FILTER_HEADER_BREAKPOINT = 1400;

  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [currentPage, setCurrentpage] = useState(1);
  const [isFiltersDrawerOpen, setIsFiltersDrawerOpen] = useState<boolean>(false);

  const filterValues = useAppSelector(selectFilterValues);
  const companyTransactions = useAppSelector(selectAllCompanyCardTransactions);
  const filteredTransactionsCount = useAppSelector(selectFilteredTransactionsCount);

  const [isTransactionDetailsOpen, setIsTransactionDetailsOpen] = useState<boolean>(false);
  const isTablet = useMediaQuery(breakpoint.tablet);
  const breakFilterHeader = useMediaQuery(BREAK_FILTER_HEADER_BREAKPOINT);

  const transactionsMissingInfoCount: number =
    filteredTransactionsCount?.TransactionsWithoutNoteAndReceiptCount;

  const isFiltering =
    (filterValues.transactionType && filterValues.transactionType !== ETransactionType.ALL) ||
    filterValues.dateRange ||
    filterValues.datePeriod?.from ||
    filterValues.datePeriod?.to;

  const { isFetching: loadingTransactions } = Expenses.useGetAllCompanyTransactions(
    { ...filterValues, page: 1, pageSize: PAGE_SIZE },
    {
      onSuccess(data) {
        dispatch(setAllCompanyCardTransaction(data));
      },
    },
  );

  const { mutate: generateTransactionsReport, isLoading: loadingCSV } =
    Expenses.useGetTransactionReport(filterValues, {
      onSuccess(data) {
        if (data) {
          const blob = new Blob([data, { type: 'text/csv' }]);
          const url = URL.createObjectURL(blob);

          const link = document.createElement('a');
          link.href = url;
          link.download = 'transactions.csv';
          link.click();
          document.body.removeChild(link);
        }
      },
    });

  return (
    <div className="flex h-full flex-col">
      {isTablet ? (
        <div className="mb-8 flex flex-col items-start justify-between gap-3 font-semibold 1400px:flex-row 1400px:items-center 1400px:gap-0">
          {breakFilterHeader && <H3>{generateActivityTransactionsHeader(filterValues)}</H3>}
          <div className="flex items-center gap-4 self-end">
            {isFiltering && (
              <Button
                startIcon="cross"
                className="pl-5"
                onClick={() => {
                  dispatch(clearTransactionFilter());
                }}>
                Clear Filters
              </Button>
            )}
            <div className="relative">
              <Button
                className="pl-6"
                size="medium"
                startIcon="filter"
                variant="secondary"
                onClick={() => {
                  setIsFiltersDrawerOpen(prev => !prev);
                }}>
                Filters
              </Button>
              {isFiltering && (
                <div className="absolute top-3 right-3 h-[10px] w-[10px] rounded-full bg-red-600" />
              )}
            </div>

            <Button
              size="medium"
              startIcon="download"
              variant="primary"
              className="w-[170px] !px-3"
              disabled={loadingCSV}
              onClick={() => {
                generateTransactionsReport();
              }}>
              {loadingCSV ? <ClipLoader color="inherit" /> : 'Export CSV'}
            </Button>
          </div>
          {!breakFilterHeader && <H3>{generateActivityTransactionsHeader(filterValues)}</H3>}
        </div>
      ) : (
        <div className="mb-8 flex w-full flex-col items-start justify-between gap-3 font-semibold">
          <H3>{generateActivityTransactionsHeader(filterValues)}</H3>
          <div className="flex w-full items-center gap-4">
            {isFiltering && (
              <Button
                startIcon="cross"
                className="w-full pl-5"
                onClick={() => {
                  dispatch(clearTransactionFilter());
                }}>
                Clear Filters
              </Button>
            )}
            <div className="relative w-full">
              <Button
                className="w-full"
                size="medium"
                startIcon="filter"
                variant="secondary"
                onClick={() => {
                  setIsFiltersDrawerOpen(prev => !prev);
                }}>
                Filters
              </Button>
              {isFiltering && (
                <div className="absolute top-3 right-3 h-[10px] w-[10px] rounded-full bg-red-600" />
              )}
            </div>
          </div>
        </div>
      )}
      {transactionsMissingInfoCount > 0 && (
        <div
          className="mb-6 flex h-[45px] w-full cursor-pointer items-center
          justify-between rounded-lg bg-gray-light p-3 text-sm font-medium dark:text-secondary-space-blue"
          onClick={() => {
            navigate(ROUTES.EXPENCESMISSINGINFO);
          }}>
          <span className="flex items-center">
            <Icon name="danger-circle" size="small" className="mx-2.5 fill-secondary-space-blue" />
            {transactionsMissingInfoCount} Transactions without notes and receipts
          </span>
          <Icon name="arrow-right" className="fill-secondary-space-blue" size="small" />
        </div>
      )}
      <ExpensesTable
        openTransactionDetailsDrawer={() => setIsTransactionDetailsOpen(true)}
        list={companyTransactions.Results}
        totalCount={companyTransactions.RowCount}
        currentPage={currentPage}
        pageSize={PAGE_SIZE}
        loading={loadingTransactions}
        onLoadTransactions={pageParams =>
          getAllCompanyTransactions({ ...filterValues, ...pageParams })
        }
        onSetCurrentPage={setCurrentpage}
      />
      <TransactionDetailsDrawer
        isOpen={isTransactionDetailsOpen}
        onClose={() => setIsTransactionDetailsOpen(false)}
        onDimmerClick={() => setIsTransactionDetailsOpen(false)}
      />
      <FiltersDrawer
        isOpen={isFiltersDrawerOpen}
        onFiltersChange={() => {
          setCurrentpage(1);
        }}
        onDimmerClick={() => {
          setIsFiltersDrawerOpen(false);
        }}
        onClose={() => {
          setIsFiltersDrawerOpen(false);
        }}
      />
    </div>
  );
};

export default ExpensesActivity;
