/* eslint-disable @typescript-eslint/no-explicit-any */
import moment from 'moment';
import { AxiosResponse } from 'axios';
import { FC, useEffect, useRef } from 'react';
import SVG from 'react-inlinesvg';
import { H2, Illustration, P, TransactionJustification } from 'components';
import { useAppDispatch } from 'hooks';

import { collapseText } from 'utils/stringUtils';
import InfiniteLoadingList from 'components/InfiniteLoadingList';
import { TableLoader } from 'components/cards/tableLoader';
import { TableCell, TableHeader, TableHeaderCell, TableRow } from 'components/table/table';

import {
  TCompanyCardTransaction,
  TCompanyCardTransactionResponse,
} from 'modules/expences/_api/expences.types';
import {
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
import { useParams } from 'react-router-dom';
import classNames from 'classnames';

interface IListHeader {
  title: string;
  flex: number;
  align?: 'right' | 'left' | 'center';
}

interface ICardTransactionsTable {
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

const CardTransactionsTable: FC<ICardTransactionsTable> = ({
  id = 'card-transactions-table',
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
  const { id: userId } = useParams();

  const DATE_HEIGHT = 60;
  const TRANSACTION_HEIGHT = 60;

  const handleTransactionRowClicked = (
    transaction: TCompanyCardTransaction,
    drawerContent: EDrawerContent,
  ) => {
    const transactionIds: TTransactionOpenedInfo = {
      userId: userId || '',
      cardId: transaction.CardId,
      transactionId: transaction.Id,
      note: transaction.Note,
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
            <TableRow seperator={false} className="pt-4">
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
            <TableCell className="flex flex-[2]">
              <div className="flex items-center">
                {renderStates(row.Status)}
                <P className="text-gray-dark">{moment(row.TransactionDate).format('LT')}</P>
              </div>
            </TableCell>
            <TableCell className="flex flex-[2]">
              <div className="flex items-center gap-2">
                <P className="text-secondary-space-blue dark:text-white">{row.MerchantName}</P>
              </div>
            </TableCell>
            <TableCell className="flex flex-[1]">
              <div className="flex items-center gap-2">
                {renderCategoryIcon(row.ExpenseCategory)}
                <P className="text-secondary-space-blue dark:text-white">{row.ExpenseCategory}</P>
              </div>
            </TableCell>
            <TableCell className="flex flex-[1]" align="center">
              <TransactionJustification
                hasAttachments={row.HasAttachments}
                hasNotes={row.HasNotes}
                note={row.Note}
                onAddNoteClicked={event => handleAddNoteClicked(event, row)}
                onAddAttachmentClicked={event => handleAddAttachmentClicked(event, row)}
              />
            </TableCell>
            <TableCell className="flex flex-[1] font-bold">
              {row.Tag && (
                <div
                  className={classNames({
                    tooltip: row.Tag?.length >= 15,
                  })}
                  data-tip={row.Tag}>
                  <div className="max-w-full overflow-hidden border-black">
                    <div className="badge badge-outline badge-md whitespace-nowrap">
                      {collapseText(row.Tag, 15)}
                    </div>
                  </div>
                </div>
              )}
            </TableCell>
            <TableCell align="right" className="flex flex-[1] px-4 font-bold">
              {renderAmount(row.Amount, row.CurrencyCode)}
            </TableCell>
          </TableRow>
        </>
      );
    } else {
      content = (
        <TableRow>
          <TableLoader />
        </TableRow>
      );
    }

    return content;
  };

  const rowHeight = ({ index }: { index: number }) => {
    const isFirst =
      list[index] &&
      formatDate(list[index]?.TransactionDate) !== formatDate(list[index - 1]?.TransactionDate);

    let height = 0;

    if (isFirst) height += DATE_HEIGHT;

    return height + TRANSACTION_HEIGHT;
  };

  const headers: IListHeader[] = [
    {
      title: 'Date',
      flex: 2,
    },
    {
      title: 'Merchant',
      flex: 2,
    },
    {
      title: 'Category',
      flex: 1,
    },
    {
      title: 'Justification',
      flex: 1,
    },
    {
      title: 'Tag',
      flex: 1,
    },
    {
      title: 'Amount',
      flex: 1,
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
                className={`flex flex-[${header.flex}]`}>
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
        <Illustration name="Empty card transactions" />
      </div>
      <H2 className="text-center text-secondary-space-blue dark:text-white">
        You haven&apos;t made any card transactions yet
      </H2>
      <P className="mx-auto mt-2 w-[366px] text-center text-secondary-space-blue">
        This section will be populated with insights when you make at least one transaction a month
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

export default CardTransactionsTable;
