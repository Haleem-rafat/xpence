/* eslint-disable @typescript-eslint/no-explicit-any */
import { FC, useEffect, useRef } from 'react';
import { AxiosResponse } from 'axios';
import moment from 'moment';
import { useAppDispatch } from 'hooks';
import classNames from 'classnames';
import { H2, Illustration, P, TransactionJustification, User } from 'components';

import { collapseText } from 'utils/stringUtils';

import { TableCell, TableHeader, TableHeaderCell, TableRow } from 'components/table/table';
import InfiniteLoadingList from 'components/InfiniteLoadingList';
import { TableLoader } from 'components/cards/tableLoader';
import {
  TCompanyCardTransaction,
  TCompanyCardTransactionResponse,
} from 'modules/expences/_api/expences.types';
import {
  getCategoryTitle,
  renderAmount,
  renderCategoryIcon,
  renderStates,
} from 'helpers/transactions/transactionTableHelper';
import {
  setAllCompanyCardTransaction,
  setTransactionOpenedInfo,
} from 'modules/expences/_store/expencesSlice';
import {
  EDrawerContent,
  TTransactionOpenedInfo,
} from 'modules/expences/_store/expencesSlice.types';

interface IListHeader {
  title: string;
  flex: number;
  minWidth: number;
  hiddenUntil?: string;
  align?: 'right' | 'left' | 'center';
}

interface IExpensesTable {
  id?: string;
  list: TCompanyCardTransaction[];
  totalCount: number;
  currentPage: number;
  pageSize: number;
  loading?: boolean;
  onLoadTransactions: ({
    page,
    pageSize,
  }: {
    page: number;
    pageSize: number;
  }) => Promise<AxiosResponse<TCompanyCardTransactionResponse, any>>;
  onSetCurrentPage: (page: number) => void;
  openTransactionDetailsDrawer: () => void;
}

const ExpensesTable: FC<IExpensesTable> = ({
  id = 'expenses-table',
  list,
  totalCount,
  currentPage,
  pageSize,
  loading = false,
  onLoadTransactions,
  onSetCurrentPage,
  openTransactionDetailsDrawer,
}) => {
  const dispatch = useAppDispatch();
  const listRef = useRef<any>();

  const DATE_HEIGHT = 60;
  const TRANSACTION_HEIGHT = 60;

  const handleTransactionRowClicked = (
    transaction: TCompanyCardTransaction,
    drawerContent: EDrawerContent,
  ) => {
    const transactionIds: TTransactionOpenedInfo = {
      userId: transaction.UserId,
      cardId: transaction.CardId,
      transactionId: transaction.Id,
      note: transaction.Note,
      tag: transaction.Tag,
      drawerContent,
    };
    dispatch(setTransactionOpenedInfo(transactionIds));
    openTransactionDetailsDrawer();
  };

  const handleAddNoteClicked = (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>,
    transaction: TCompanyCardTransaction,
  ) => {
    event.stopPropagation();
    handleTransactionRowClicked(transaction, EDrawerContent.ATTACH_NOTE);
  };

  const handleAddAttachmentClicked = (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>,
    transaction: TCompanyCardTransaction,
  ) => {
    event.stopPropagation();
    handleTransactionRowClicked(transaction, EDrawerContent.ATTACH_RECEIPT);
  };

  const formatDate = (date: string) => {
    if (date) return moment(date).format('LL');
  };

  const loadMoreRows = async () => {
    const page = currentPage + 1;
    onSetCurrentPage(page);

    const response = await onLoadTransactions({ page, pageSize });

    // TODO: Resolve this workaround with the backend team, this is made
    // following the request of Radu.
    for (const result of response.data.Results) {
      if (result.MerchantName === 'Credit transfer') result.MerchantName = 'Top-up';
      if (result.ExpenseCategory === 'TopUp') result.ExpenseCategory = 'Top-up';
    }

    const responseList = response.data.Results || [];
    const newList = [...list, ...responseList];

    dispatch(setAllCompanyCardTransaction({ ...response.data, Results: newList }));
  };

  const rowRenderer = ({ index, isLoaded }: { index: number; isLoaded: boolean }) => {
    let content;
    const row = list[index];

    if (row && isLoaded) {
      content = (
        <>
          {(index === 0 ||
            formatDate(row.TransactionDate) !== formatDate(list[index - 1].TransactionDate)) && (
            <TableRow seperator={false} className="h-[60px] pt-4">
              <TableCell>
                <P semibold id={`date-group-${row.TransactionDate}`}>
                  {formatDate(row.TransactionDate)}
                </P>
              </TableCell>
            </TableRow>
          )}

          <TableRow
            key={row.Id}
            className="z-10 flex h-[60px] cursor-pointer items-center bg-white hover:bg-gray-light dark:hover:bg-secondary-dark-purple"
            onClick={() => handleTransactionRowClicked(row, EDrawerContent.TRAN_DETAILS)}>
            <TableCell className="hidden min-w-[140px] flex-[1] px-3 1250px:flex">
              <div className="flex items-center">
                {renderStates(row.Status)}
                <P className="text-gray-dark">{moment(row.TransactionDate).format('LT')}</P>
              </div>
            </TableCell>
            <TableCell className="flex min-w-[150px] max-w-full flex-[2] px-3">
              <P className="max-w-full overflow-hidden text-ellipsis whitespace-nowrap text-secondary-space-blue dark:text-white">
                {row.MerchantName}
              </P>
            </TableCell>
            <TableCell className="hidden min-w-[210px] flex-[1] overflow-hidden px-3 1400px:flex">
              <div className="flex items-center gap-1">
                {renderCategoryIcon(row.ExpenseCategory)}
                <P className="max-w-sm text-ellipsis whitespace-nowrap text-secondary-space-blue dark:text-white">
                  {getCategoryTitle(row.ExpenseCategory)}
                </P>
              </div>
            </TableCell>
            <TableCell className="hidden min-w-[190px] flex-[2] px-3 tablet:flex">
              <User name={row.FirstName + ' ' + row.LastName} team="" avatarSize="xsmall" />
            </TableCell>
            <TableCell className="hidden min-w-[100px] flex-[1] px-3 720px:flex" align="center">
              <TransactionJustification
                hasAttachments={row.HasAttachments}
                hasNotes={row.HasNotes}
                note={row.Note}
                onAddNoteClicked={event => handleAddNoteClicked(event, row)}
                onAddAttachmentClicked={event => handleAddAttachmentClicked(event, row)}
              />
            </TableCell>
            <TableCell className="hidden min-w-[100px] flex-[1] px-3 font-bold tablet:flex">
              {row.Tag && (
                <div
                  className={classNames({
                    tooltip: row.Tag?.length >= 15,
                  })}
                  data-tip={row.Tag}>
                  <div className="max-w-full overflow-hidden border-black">
                    <div className="badge-outline badge badge-md whitespace-nowrap">
                      {collapseText(row.Tag, 15)}
                    </div>
                  </div>
                </div>
              )}
            </TableCell>
            <TableCell align="right" className="flex min-w-[100px] flex-[1] px-4 font-bold">
              {renderAmount(row.Amount, row.CurrencyCode)}
            </TableCell>
          </TableRow>
        </>
      );
    } else {
      content = (
        <TableRow className="h-[60px]">
          <TableLoader />
        </TableRow>
      );
    }

    return content;
  };

  const rowHeight = ({ index }: { index: number }) => {
    const isFirst =
      list[index] &&
      formatDate(list[index].TransactionDate) !== formatDate(list[index - 1]?.TransactionDate);

    let height = 0;

    if (isFirst) height += DATE_HEIGHT;

    return height + TRANSACTION_HEIGHT;
  };

  const headers: IListHeader[] = [
    {
      title: 'Date',
      flex: 1,
      minWidth: 140,
      hiddenUntil: '1250px',
    },
    {
      title: 'Merchant',
      flex: 2,
      minWidth: 150,
    },
    {
      title: 'Category',
      flex: 1,
      minWidth: 210,
      hiddenUntil: '1400px',
    },
    {
      title: 'Card Holder',
      flex: 2,
      minWidth: 230,
      hiddenUntil: 'tablet',
    },
    {
      title: 'Justification',
      flex: 1,
      minWidth: 100,
      hiddenUntil: '720px',
    },
    {
      title: 'Tag',
      flex: 1,
      minWidth: 100,
      hiddenUntil: 'tablet',
    },
    {
      title: 'Amount',
      flex: 1,
      minWidth: 100,
      align: 'right',
    },
  ];

  const headersRenderer = () => {
    return (
      <TableHeader className="flex flex-col">
        <TableRow header className="flex">
          {headers.map((header: IListHeader, index: number) => {
            return (
              <TableHeaderCell
                key={index}
                align={header.align}
                style={{ minWidth: `${header.minWidth}px` }}
                className={classNames({
                  [`flex flex-[${header.flex}]`]: !header.hiddenUntil,
                  [`hidden ${header.hiddenUntil}:flex flex-[${header.flex}]`]: header.hiddenUntil,
                })}>
                {header.title}
              </TableHeaderCell>
            );
          })}
        </TableRow>
      </TableHeader>
    );
  };

  const TransactionsEmptyState = () => (
    <div className="w-full">
      <div className="flex justify-center">
        <Illustration name="Empty card transactions" width="400px" height="300px" />
      </div>
      <H2 className="text-center text-secondary-space-blue dark:text-white">
        No transactions found
      </H2>
      <P className="mx-auto mt-2 w-[366px] text-center text-secondary-space-blue">
        No transaction found for the selected period, or transaction type
      </P>
    </div>
  );

  useEffect(() => {
    listRef?.current?.recomputeRowHeights();
  }, [list]);

  return (
    <div className="flex h-full w-full flex-col">
      <InfiniteLoadingList
        id={id}
        listRef={listRef}
        list={list}
        totalCount={totalCount}
        pageSize={pageSize}
        rowCount={list.length}
        loading={loading}
        rowRenderer={rowRenderer}
        headersRenderer={headersRenderer}
        rowHeight={rowHeight}
        onLoadMoreRows={loadMoreRows}
        emptyState={TransactionsEmptyState}
      />
    </div>
  );
};

export default ExpensesTable;
