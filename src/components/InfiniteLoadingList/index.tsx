/* eslint-disable @typescript-eslint/no-explicit-any */
import { breakpoint } from 'constants/breakpoints';
import { useMediaQuery } from 'hooks';
import React, { useRef, useEffect } from 'react';
import {
  InfiniteLoader as _InfiniteLoader,
  List as _List,
  AutoSizer as _AutoSizer,
  ListProps,
  InfiniteLoaderProps,
  InfiniteLoaderChildProps,
  AutoSizerProps,
  ListRowProps,
} from 'react-virtualized';
import 'react-virtualized/styles.css';

const List = _List as unknown as React.FC<ListProps>;
const InfiniteLoader = _InfiniteLoader as unknown as React.FC<InfiniteLoaderProps>;
const AutoSizer = _AutoSizer as unknown as React.FC<AutoSizerProps>;

const STATUS_LOADING = 1;
const STATUS_LOADED = 2;

interface Props {
  id?: string;
  listRef: any;
  list: any[];
  totalCount: number;
  pageSize: number;
  rowCount: number;
  listClassName?: string;
  loading?: boolean;
  hideHeaders?: boolean;
  emptyState?: () => React.ReactNode;
  headersRenderer: () => React.ReactNode;
  rowRenderer: ({ index, isLoaded }: { index: number; isLoaded: boolean }) => React.ReactNode;
  rowHeight: ({ index }: { index: number }) => number;
  onLoadMoreRows: () => Promise<void>;
}

export const InfiniteLoadingList: React.FC<Props> = ({
  id = 'virtualized-list',
  listRef,
  list,
  totalCount,
  pageSize,
  rowCount,
  listClassName = '',
  loading = false,
  emptyState = () => null,
  hideHeaders,
  headersRenderer,
  rowRenderer: _rowRenderer,
  rowHeight,
  onLoadMoreRows,
}) => {
  const loadedRowsMap = useRef<any>({});
  const loadedRowCount = useRef<number>(0);
  const loadingRowCount = useRef<number>(0);

  useEffect(() => {
    if (totalCount) {
      loadedRowsMap.current = {};

      for (let i = 0; i < list.length; i++) {
        loadedRowsMap.current[i] = STATUS_LOADED;
      }

      loadedRowCount.current = list.length;
      loadingRowCount.current = list.length;

      listRef?.current?.scrollToRow(0);
    }
  }, [totalCount, listRef]);

  const isRowLoaded = ({ index }: { index: number }) => {
    return !!loadedRowsMap.current[index];
  };

  const loadMoreRows = async ({ startIndex }: { startIndex: number }) => {
    if (list.length < totalCount && startIndex >= list.length && startIndex === rowCount + 1) {
      const stopIndex = startIndex + pageSize - 1;
      const increment = stopIndex - startIndex + 1;

      for (let i = startIndex; i <= stopIndex; i++) {
        loadedRowsMap.current[i] = STATUS_LOADING;
      }

      loadingRowCount.current = loadingRowCount.current + increment;

      await onLoadMoreRows();

      for (let i = startIndex; i <= stopIndex; i++) {
        loadedRowsMap.current[i] = STATUS_LOADED;
      }

      loadedRowCount.current = loadedRowCount.current + increment;
      loadingRowCount.current = loadingRowCount.current - increment;
    } else {
      const loadedCount = totalCount === 0 ? 0 : rowCount || pageSize;

      for (let i = 0; i <= loadedCount; i++) {
        loadedRowsMap.current[i] = STATUS_LOADED;
      }

      loadedRowCount.current = loadedCount;
      loadingRowCount.current = 0;
    }

    listRef?.current?.recomputeRowHeights();
  };

  const EmptyState = () => {
    return (
      <div className="absolute h-full w-full bg-white dark:bg-secondary-space-blue">
        {emptyState()}
      </div>
    );
  };

  const rowRenderer = ({ index, key, style }: ListRowProps) => {
    const isLoaded = loadedRowsMap.current[index] === STATUS_LOADED;

    return (
      <div className="align-center flex flex-col" key={key} style={style}>
        {_rowRenderer({ index, isLoaded })}
      </div>
    );
  };

  const offset = list.length === totalCount ? 0 : 2;
  const _rowCount = (rowCount || pageSize) + offset;

  return (
    <div className="relative flex h-full w-full flex-col">
      {!hideHeaders && headersRenderer()}

      <div className={`h-full w-full ${listClassName}`}>
        <InfiniteLoader
          isRowLoaded={isRowLoaded}
          loadMoreRows={loadMoreRows}
          rowCount={_rowCount}
          threshold={0}
          minimumBatchSize={pageSize}>
          {({ onRowsRendered, registerChild }: InfiniteLoaderChildProps) => (
            <AutoSizer>
              {({ width, height }) => (
                <List
                  ref={(ref: any) => {
                    listRef.current = ref;
                    registerChild(ref);
                  }}
                  id={id}
                  height={height}
                  overscanRowCount={pageSize}
                  onRowsRendered={onRowsRendered}
                  rowCount={_rowCount}
                  rowHeight={rowHeight}
                  rowRenderer={rowRenderer}
                  width={width}
                  scrollToAlignment="start"
                />
              )}
            </AutoSizer>
          )}
        </InfiniteLoader>
      </div>

      {/* Empty State Overlay */}
      {totalCount === 0 && !loading && <EmptyState />}
    </div>
  );
};

export default InfiniteLoadingList;
