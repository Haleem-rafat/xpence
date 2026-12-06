import classNames from 'classnames';
import { EStates, Icon, P, States } from 'components';
import { BalanceFormatter } from 'helpers/balanceFormatter';
import { TXpenceCategory } from 'modules/cards/_api/cardControls/cardsControls.types';
import { TTransactionStatus } from 'modules/cards/_api/cards/cards.types';
import { categories } from 'modules/cards/_components/setControls/categoryControlLimit/categoriesControlLimitData';
import {
  TCompanyCardTransaction,
  TGroupedCompanyTransactionsByDate,
} from 'modules/expences/_api/expences.types';
import moment from 'moment';

export const groupTransactionsByDate = (transactions: TCompanyCardTransaction[]) => {
  const transactionsGroupedByDate = transactions.reduce(
    (
      result: { [key: string]: TCompanyCardTransaction[] },
      currentValue: TCompanyCardTransaction,
    ) => {
      const date: string = currentValue.TransactionDate.slice(0, 10);
      result[date] = result[date] || [];
      result[date].push(currentValue);
      return result;
    },
    {},
  );

  const dateGroups: TGroupedCompanyTransactionsByDate[] = [];
  Object.keys(transactionsGroupedByDate).map((key: string) => {
    return dateGroups.push({
      date: moment(transactionsGroupedByDate[key][0]?.TransactionDate).format('LL'),
      transactions: transactionsGroupedByDate[key],
    });
  });

  return dateGroups;
};

export function renderStates(status: TTransactionStatus) {
  switch (status) {
    case 'Authorised':
      return <States state={EStates.PENDING} />;
    case 'Settled':
      return <States state={EStates.COMPLETED} />;
    case 'Declined':
      return <States state={EStates.REJECTED} />;
    default:
      return <States state={EStates.PENDING} />;
  }
}

export function getIconNameByTransactionCategory(name: TXpenceCategory) {
  return categories.find(category => category?.xpenceCCName === name)?.icon;
}

export function renderCategoryIcon(name: TXpenceCategory) {
  const iconName = categories.find(category => category?.xpenceCCName === name)?.icon;
  return (
    <Icon name={iconName} size="medium" className="text-secondary-space-blue dark:text-white" />
  );
}

export function getCategoryTitle(name: TXpenceCategory) {
  return categories.find(category => category?.xpenceCCName === name)?.title;
}

export function renderAmount(amount: number, currencyCode: string) {
  return (
    <BalanceFormatter
      inline
      currencyCode={currencyCode}
      value={amount}
      fixedComponent={children => (
        <P
          bold
          medium
          className={classNames({
            'text-primary-aqua-green': amount > 0,
            'dark:text-white': amount <= 0,
          })}>
          {children}
        </P>
      )}
      decimalComponent={children => (
        <P
          bold
          medium
          className={classNames({
            'text-primary-aqua-green': amount > 0,
            'dark:text-white': amount <= 0,
          })}>
          {children}
        </P>
      )}
    />
  );
}
