import classNames from 'classnames';
import { Drawer, H2, DatePickerInput, Icon, P, IconProps } from 'components';
import { useAppDispatch, useAppSelector } from 'hooks';
import {
  selectFilterValues,
  setDateRangeFilter,
  setTransactionDateRange,
  setTransactionTypeFilter,
} from 'modules/expences/_store/expencesSlice';
import { EDateRange, ETransactionType } from 'modules/expences/_store/expencesSlice.types';
import moment from 'moment';
import React, { useRef, useState } from 'react';

interface Props {
  isOpen: boolean;
  onFiltersChange: () => void;
  onDimmerClick?: () => void;
  onClose: () => void;
}

const FiltersDrawer: React.FC<Props> = ({ isOpen, onFiltersChange, onDimmerClick, onClose }) => {
  const dispatch = useAppDispatch();
  const filterValues = useAppSelector(selectFilterValues);

  const customDate = useRef({ from: '', to: '' });

  const startOfMonth = moment().startOf('month').format('D MMM');
  const lastTwoMonths = moment().subtract(1, 'months').format('D MMM');
  const lastThreeMonths = moment().subtract(2, 'months').format('D MMM');
  const endOfMonth = moment().endOf('month').format('D MMM');

  const handleFilterChange = (filterType: ETransactionType) => {
    onFiltersChange();

    if (filterValues.transactionType === filterType) {
      dispatch(setTransactionTypeFilter(ETransactionType.NONE));
    } else dispatch(setTransactionTypeFilter(filterType));
  };

  const handleDateRangeChange = (selectedDateRange: EDateRange) => {
    onFiltersChange();

    dispatch(setTransactionDateRange(selectedDateRange));

    if (filterValues.dateRange === selectedDateRange && selectedDateRange !== EDateRange.CUSTOM) {
      dispatch(setTransactionDateRange(EDateRange.UNSET));
      dispatch(setDateRangeFilter({ from: '', to: '' }));
    } else {
      dispatch(setTransactionDateRange(selectedDateRange));

      let date = {
        from: '',
        to: '',
      };

      switch (selectedDateRange) {
        case EDateRange.THIS_MONTH:
          date = {
            from: moment.utc().startOf('month').format(),
            to: moment().utc().format(),
          };
          break;
        case EDateRange.LAST_2_MONTHS:
          date = {
            from: moment().utc().subtract(2, 'months').format(),
            to: moment().utc().format(),
          };
          break;
        case EDateRange.LAST_3_MONTHS:
          date = {
            from: moment().utc().subtract(3, 'months').format(),
            to: moment().utc().format(),
          };
          break;
        case EDateRange.CUSTOM:
          date = {
            from: customDate.current.from,
            to: customDate.current.to,
          };
          break;
        default:
          date = {
            from: '',
            to: '',
          };
      }

      dispatch(setDateRangeFilter(date));
    }
  };

  const TransactionTypeFilter = ({
    name,
    icon,
    type,
  }: {
    name: string;
    icon: IconProps['name'];
    type: ETransactionType;
  }) => {
    return (
      <div
        className={classNames(
          'flex flex-1 cursor-pointer flex-col items-center justify-center gap-y-2 rounded-lg',
          'border border-solid border-white px-4 py-6 hover:bg-primary-purple-hover max-tablet:px-1',
          { 'bg-primary-purple': filterValues.transactionType === type },
        )}
        onClick={() => {
          handleFilterChange(type);
        }}>
        <div className="rounded-lg bg-white p-2">
          <Icon name={icon} className="text-primary-purple-active" />
        </div>
        <P className="whitespace-nowrap">{name}</P>
      </div>
    );
  };

  const DateRangeFilter = ({
    name,
    range,
    type,
  }: {
    name: string;
    range: string;
    type: EDateRange;
  }) => {
    return (
      <div
        className={
          `flex	cursor-pointer justify-between rounded-lg border border-solid border-white p-4 hover:bg-primary-purple-hover` +
          `${filterValues.dateRange === type ? ' bg-primary-purple' : ''}`
        }
        onClick={() => {
          handleDateRangeChange(type);
        }}>
        <div>{name}</div>
        <div>{range}</div>
      </div>
    );
  };

  return (
    <Drawer isOpen={isOpen} onDimmerClick={onDimmerClick}>
      <div className="flex flex-col py-11 text-white">
        <Icon name="cross" onClick={onClose} className="ml-auto cursor-pointer" />
        <div className="mb-8 pt-7">
          <H2>Filter Transactions</H2>
          <P className="pt-2">Please select the required filters</P>
        </div>
        <div className="flex w-full flex-col gap-4">
          <h2 className="text-lg font-semibold">Transaction Type</h2>
          <div className="flex w-full flex-row justify-between gap-2">
            <TransactionTypeFilter
              name="All Transactions"
              icon="allTransactions"
              type={ETransactionType.ALL}
            />
            <TransactionTypeFilter
              name="In Transactions"
              icon="inTransactions"
              type={ETransactionType.IN}
            />
            <TransactionTypeFilter
              name="Out Transactions"
              icon="outTransactions"
              type={ETransactionType.OUT}
            />
          </div>
        </div>
        <div className="mb-4 pt-8">
          <h2 className="text-lg font-semibold dark:text-white">Select date range</h2>
        </div>
        <div className="mb-8 flex flex-col gap-y-4">
          <DateRangeFilter
            name="This month"
            range={`${startOfMonth} - ${endOfMonth}`}
            type={EDateRange.THIS_MONTH}
          />
          <DateRangeFilter
            name="Last 2 months"
            range={`${lastTwoMonths} - ${endOfMonth}`}
            type={EDateRange.LAST_2_MONTHS}
          />
          <DateRangeFilter
            name="Last 3 months"
            range={`${lastThreeMonths} - ${endOfMonth}`}
            type={EDateRange.LAST_3_MONTHS}
          />
        </div>
        <div className="mb-4 pt-8">
          <h2 className="text-lg font-semibold dark:text-white">Custom Period </h2>
        </div>
        <div className="flex flex-wrap gap-4">
          <div className="flex flex-1">
            <DatePickerInput
              onChange={date => {
                customDate.current = {
                  ...customDate.current,
                  from: moment.utc(date).startOf('day').toISOString(),
                };
                handleDateRangeChange(EDateRange.CUSTOM);
              }}
              title="From"
              selectsStart
              selected={new Date(filterValues?.datePeriod?.from || Date.now())}
              startDate={new Date(filterValues?.datePeriod?.from || Date.now())}
              endDate={new Date(filterValues?.datePeriod?.to || Date.now())}
            />
          </div>
          <div className="flex flex-1">
            <DatePickerInput
              onChange={date => {
                customDate.current = {
                  ...customDate.current,
                  to: moment.utc(date).startOf('day').toISOString(),
                };

                handleDateRangeChange(EDateRange.CUSTOM);
              }}
              title="To"
              selectsEnd
              selected={new Date(filterValues?.datePeriod?.to || Date.now())}
              startDate={new Date(filterValues?.datePeriod?.from || Date.now())}
              endDate={new Date(filterValues?.datePeriod?.to || Date.now())}
            />
          </div>
        </div>
      </div>
    </Drawer>
  );
};

export default FiltersDrawer;
