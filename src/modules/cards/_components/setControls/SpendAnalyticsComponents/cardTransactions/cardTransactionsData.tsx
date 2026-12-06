import { IconProps } from 'components';
import { formatCurrency } from 'utils/numberUtils';

type TransactionDashboardCardType = {
  icon: IconProps['name'];
  title: string;
  amount: string | number;
};

export const transactionDashboardCardData: Array<TransactionDashboardCardType> = [
  {
    title: 'Average Transaction Amount',
    amount: formatCurrency(567045.21, 'AED'),
    icon: 'transactions',
  },
  {
    title: 'Most Frequent Transaction Category',
    amount: 'Marketing',
    icon: 'marketing',
  },
  {
    title: 'Most Frequent Merchant',
    amount: 'Starbucks',
    icon: 'merchant',
  },
  {
    title: 'Average No. of Top-up requests',
    amount: 23,
    icon: 'cards',
  },
  {
    title: 'Average Top-up Amount',
    amount: '567045.21 AED',
    icon: 'cash',
  },
];
