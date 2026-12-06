/* eslint-disable @typescript-eslint/no-explicit-any */
import { breakpoint } from 'constants/breakpoints';
import React, { useEffect, useRef } from 'react';
import classNames from 'classnames';
import moment from 'moment';
import { H2, H3, Icon, IconProps, Illustration, P } from 'components';
import { useAppDispatch, useMediaQuery } from 'hooks';

import { EWalletOperationType } from 'helpers/account/types';
import InfiniteLoadingList from 'components/InfiniteLoadingList';
import { TableLoader } from 'components/cards/tableLoader';
import { TableCell, TableHeader, TableHeaderCell, TableRow } from 'components/table/table';

import {
  getOperationIconName,
  getOperationTransactionType,
} from 'helpers/account/walletOperationsHelper';
import { renderAmount } from 'helpers/transactions/transactionTableHelper';
import { TWalletOperation } from 'modules/account/_api/accounts.types';
import { getWalletOperations } from 'modules/account/_api/accountsApi';
import { setWalletOperations } from 'modules/account/_store/accountSlice';
import WalletOperationStatus from './WalletOperationStatus';

interface IListHeader {
  title: string;
  className?: string;
  align?: 'right' | 'left' | 'center';
}

interface WalletOperationsTableProps {
  isScrolled: boolean;
  walletId: string;
  list: TWalletOperation[];
  totalCount: number;
  currentPage: number;
  pageSize: number;
  loading?: boolean;
  onSetCurrentPage: (page: number) => void;
  onTransactionClick: (transaction: TWalletOperation) => void;
}

export const WalletOperationsTable: React.FC<WalletOperationsTableProps> = ({
  isScrolled,
  walletId,
  list,
  totalCount,
  currentPage,
  pageSize,
  loading,
  onSetCurrentPage,
  onTransactionClick,
}) => {
  const dispatch = useAppDispatch();
  const listRef = useRef<any>();

  const isMobile = useMediaQuery(breakpoint.mobile, breakpoint.tablet);

  const DATE_HEIGHT = 60;
  const OPERATION_HEIGHT = 60;

  const formatDate = (date: string) => {
    if (date) return moment(date).format('LL');
  };

  const loadMoreRows = async () => {
    const page = currentPage + 1;
    onSetCurrentPage(page);

    const response = await getWalletOperations({ walletId, page, pageSize });

    const responseList = response.data.Results || [];
    const newList = [...list, ...responseList];

    dispatch(setWalletOperations({ ...response.data, Results: newList }));
  };

  const OperationsEmptyState = () => (
    <div className="flex w-full flex-col items-center justify-center">
      <Illustration name="ItemsEmpty" />
      <H2 bold>You don&apos;t have any transactions yet.</H2>
      <P>When you have transactions they will be displayed here</P>
    </div>
  );

  const rowRenderer = ({ index, isLoaded }: { index: number; isLoaded: boolean }) => {
    let content;
    const row = list[index];
    const operationTransactionType: EWalletOperationType = getOperationTransactionType(row);
    const operationTransactionIconName: IconProps['name'] =
      getOperationIconName(operationTransactionType);

    if (row && isLoaded) {
      content = (
        <>
          {(index === 0 || formatDate(row.CreatedAt) !== formatDate(list[index - 1].CreatedAt)) && (
            <TableRow seperator={false} className="h-[60px] pt-4">
              <TableCell>
                <P semibold id={`date-group-${row.CreatedAt}`}>
                  {formatDate(row.CreatedAt)}
                </P>
              </TableCell>
            </TableRow>
          )}

          <TableRow
            className="z-10 flex h-[60px] w-full cursor-pointer bg-white hover:bg-gray-100 dark:hover:bg-secondary-dark-purple"
            key={row.Id}
            onClick={() => onTransactionClick(row)}>
            <TableCell className="hidden h-[60px] min-w-[200px] basis-1/4 items-center text-gray-dark tablet:flex">
              <WalletOperationStatus status={row.Status} />
              {moment(row.CreatedAt).format('LT')}
            </TableCell>
            <TableCell className="flex h-[60px] min-w-0 shrink grow basis-2/4 items-center gap-3 place-self-start tablet:min-w-[300px]">
              <Icon
                name={operationTransactionIconName}
                className={classNames('rounded-full bg-primary-purple text-white', {
                  'p-1': operationTransactionIconName === 'add-money',
                })}
              />
              <P>{operationTransactionType}</P>
            </TableCell>
            <TableCell align="right" className="flex shrink-0 basis-1/4 items-center whitespace-nowrap">
              <P bold>{renderAmount(row.Amount, row.CurrencyCode)}</P>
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
      list[index] && formatDate(list[index]?.CreatedAt) !== formatDate(list[index - 1]?.CreatedAt);

    let height = 0;

    if (isFirst) height += DATE_HEIGHT;

    return height + OPERATION_HEIGHT;
  };

  const headers: IListHeader[] = [
    {
      title: 'Date',
      className: 'hidden min-w-[200px] basis-1/4 tablet:block',
    },
    {
      title: 'Type of transaction',
      className: 'min-w-0 basis-2/4 shrink grow tablet:min-w-[200px]',
    },
    {
      title: 'Amount',
      className: 'basis-1/4',
      align: 'right',
    },
  ];

  const headersRenderer = () => {
    return (
      <TableHeader className={`flex flex-col ${isScrolled && 'top-[155px] !w-full bg-white'}`}>
        {!isScrolled && <H3 className="px-5">All Transactions</H3>}
        <TableRow header className="mt-4 flex w-full">
          {headers.map((header: IListHeader, index: number) => {
            return (
              <TableHeaderCell key={index} align={header.align} className={header.className}>
                {header.title}
              </TableHeaderCell>
            );
          })}
        </TableRow>
      </TableHeader>
    );
  };

  useEffect(() => {
    listRef?.current?.recomputeRowHeights();
  }, [list]);

  return (
    <div
      // on phones the header leaves little room, so keep the list usable
      // and let the page scroll instead
      className={classNames('flex h-full min-h-[70vh] w-full flex-col desktop:min-h-0', {
        'mt-3': !isScrolled,
        '-mt-[90px]': isScrolled && isMobile,
      })}>
      <InfiniteLoadingList
        id="wallet-operations-list"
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
        emptyState={OperationsEmptyState}
      />
    </div>
  );
};
