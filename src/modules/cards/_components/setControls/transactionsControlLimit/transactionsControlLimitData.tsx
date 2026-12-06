import { ECurrencyCode } from 'constants/countries';
import { IconProps, P } from 'components';
import { BalanceFormatter } from 'helpers/balanceFormatter';
import {
  TCardControl,
  TCardControlPermission,
} from 'modules/cards/_api/cardControls/cardsControls.types';

export type PermissionControlLimit = {
  icon: IconProps['name'];
  title: string;
  descriptionEnabled: JSX.Element;
  descriptionDisabled: JSX.Element;
  type: TCardControl;
  transactionName: TCardControlPermission;
};

const maxLimitMap = {
  maxContactlessLimit: {
    [ECurrencyCode.UAE]: 300,
    [ECurrencyCode.BAHRAIN]: 30,
  },
  dailyWithdrawLimit: {
    [ECurrencyCode.UAE]: 5000,
    [ECurrencyCode.BAHRAIN]: 500,
  },
};

export const permissionControlLimits: (
  currency: ECurrencyCode,
) => Array<PermissionControlLimit> = currency => [
  {
    icon: 'in-person-payment',
    title: 'In-person transactions',
    descriptionDisabled: (
      <P>Disable to stop your card from making chip-and-pin and contactless payments</P>
    ),
    descriptionEnabled: <P>Enable your card to make chip-and-pin and contactless payments</P>,
    type: 'PosTransactionsAllowed',
    transactionName: 'PosTransactions',
  },
  {
    icon: 'contact-payment',
    title: 'Contactless payments',
    descriptionDisabled: (
      <P className="gap-1">
        You can disable contactless payment from here for added security.
        <P semibold className="inline font-semibold">
          {' '}
          Maximum contactless transaction limit{' '}
          <BalanceFormatter
            inline
            value={maxLimitMap.maxContactlessLimit[currency]}
            currencyCode={currency}
            fixedComponent={children => <P semibold>{children}</P>}
            decimalComponent={children => <P semibold>{children}</P>}
          />
        </P>
      </P>
    ),
    descriptionEnabled: (
      <P className="gap-1">
        You can enable contactless payment from here for added security.
        <P semibold className="inline font-semibold">
          {' '}
          Maximum contactless transaction limit{' '}
          <BalanceFormatter
            inline
            value={maxLimitMap.maxContactlessLimit[currency]}
            currencyCode={currency}
            fixedComponent={children => <P semibold>{children}</P>}
            decimalComponent={children => <P semibold>{children}</P>}
          />
        </P>
      </P>
    ),
    type: 'ContactlessTransactionsAllowed',
    transactionName: 'ContactlessTransactions',
  },
  {
    icon: 'local-cash-withdrawals',
    title: 'Local cash withdrawals',
    descriptionDisabled: (
      <P className="gap-1">
        Do not plan to get cash from ATMs? switch them off here.
        <P semibold className="inline font-semibold">
          {' '}
          Daily withdrawal limit{' '}
          <BalanceFormatter
            inline
            value={maxLimitMap.dailyWithdrawLimit[currency]}
            currencyCode={currency}
            fixedComponent={children => <P semibold>{children}</P>}
            decimalComponent={children => <P semibold>{children}</P>}
          />
        </P>
      </P>
    ),
    descriptionEnabled: (
      <P className="gap-1">
        Planning to get cash from ATMs? switch them on here.
        <P semibold className="inline font-semibold">
          {' '}
          Daily withdrawal limit{' '}
          <BalanceFormatter
            inline
            value={maxLimitMap.dailyWithdrawLimit[currency]}
            currencyCode={currency}
            fixedComponent={children => <P semibold>{children}</P>}
            decimalComponent={children => <P semibold>{children}</P>}
          />
        </P>
      </P>
    ),
    type: 'AtmTransactionsAllowed',
    transactionName: 'AtmTransactions',
  },
  {
    icon: 'bag',
    title: 'Online transactions',
    descriptionDisabled: <P>Do not shop online? switch off online transactions here</P>,
    descriptionEnabled: <P>Do not shop online? switch on online transactions here</P>,
    type: 'OnlineTransactionsAllowed',
    transactionName: 'OnlineTransactions',
  },
  {
    icon: 'globe',
    title: 'International spending',
    descriptionDisabled: (
      <P>Disable foreign transactions here (international, personal, cash withdrawals)</P>
    ),
    descriptionEnabled: (
      <P>Enable foreign transactions here (international, personal, cash withdrawals)</P>
    ),
    type: 'InternationalTransactionsAllowed',
    transactionName: 'InternationalTransactions',
  },
];
