import { Tabs } from 'components';

import SpendAnalyticsComponents from './SpendAnalyticsComponents';

export const SpendAnalytics = () => {
  const panes = [
    {
      title: 'Transactions',
      key: 'transactions',
      component: <SpendAnalyticsComponents.CardTransactions />,
    },
  ];

  return (
    <div className="flex h-full flex-col overflow-hidden">
      <Tabs type="filled" panes={panes} />
    </div>
  );
};
