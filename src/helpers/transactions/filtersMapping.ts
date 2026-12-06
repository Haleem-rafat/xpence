import moment from 'moment';
import {
  EDateRange,
  ETransactionType,
  IFilterValues,
} from 'modules/expences/_store/expencesSlice.types';

const generateActivityTransactionsHeader = (filterValues: IFilterValues) => {
  let transactions: string;
  switch (filterValues.transactionType) {
    case ETransactionType.IN:
      transactions = 'Incoming transactions';
      break;
    case ETransactionType.OUT:
      transactions = 'Outgoing transactions';
      break;
    case ETransactionType.ALL:
    default:
      transactions = 'All transactions';
      break;
  }

  let dateRange = '';
  switch (filterValues.dateRange) {
    case EDateRange.THIS_MONTH:
      dateRange = ' of this month';
      break;
    case EDateRange.LAST_2_MONTHS:
      dateRange = ' of the last 2 months';
      break;
    case EDateRange.LAST_3_MONTHS:
      dateRange = ' of the last 3 months';
      break;
    case EDateRange.CUSTOM:
      if (filterValues.datePeriod?.from) {
        dateRange = ` of the period ${moment(filterValues.datePeriod?.from).format('DD MMM YYYY')}`;
        if (filterValues.datePeriod?.to)
          dateRange += ` to ${moment(filterValues.datePeriod?.to).format('DD MMM YYYY')}`;
        else dateRange += ` until now`;
      }
      break;
  }
  return `${transactions} ${dateRange}`;
};

export default generateActivityTransactionsHeader;
