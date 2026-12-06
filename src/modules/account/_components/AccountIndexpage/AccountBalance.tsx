import { CardsLimitProgressBar, H1, P } from 'components';
import { EProgressLength } from 'components/cardsLimitProgressBar';
import { BalanceFormatter } from 'helpers/balanceFormatter';
import { getProgressBarColor } from 'utils/cardUtils';
import { TWallet } from 'modules/account/_api/accounts.types';

import { EProgressBar } from 'enums/progressBar';

export const AccountBalance: React.FC<{ currentWallet: TWallet | undefined }> = ({
  currentWallet,
}) => {
  const progress = currentWallet
    ? (currentWallet.Balance / currentWallet.MaxBalanceLimit) * 100
    : 0;
  const remainingAmount = (currentWallet?.MaxBalanceLimit || 0) - (currentWallet?.Balance || 0);
  return (
    <div className="mt-2 flex flex-col md:max-w-[710px] lg:max-w-[780px]">
      <P> Current balance</P>

      <BalanceFormatter
        value={currentWallet?.Balance || 0}
        currencyCode={currentWallet?.CurrencyCode}
        fixedComponent={children => <H1 bold>{children}</H1>}
        decimalComponent={children => (
          <P medium semibold className="self-end">
            {children}
          </P>
        )}
      />

      <div className="mt-5 mb-2 flex items-center justify-between sm:text-xs">
        <P>Account limit</P>
        <P small className="text-gray-dark">
          <BalanceFormatter
            inline
            value={currentWallet?.Balance || 0}
            currencyCode={currentWallet?.CurrencyCode}
            fixedComponent={children => <span>{children}</span>}
            decimalComponent={children => <span>{children}</span>}
          />
          <span>&nbsp;of&nbsp;</span>
          <BalanceFormatter
            inline
            value={currentWallet?.MaxBalanceLimit || 0}
            currencyCode={currentWallet?.CurrencyCode}
            fixedComponent={children => <span>{children}</span>}
            decimalComponent={children => <span>{children}</span>}
          />
        </P>
      </div>

      <CardsLimitProgressBar
        progress={progress}
        state={getProgressBarColor(progress, EProgressBar.SUFFICIENT_SECONDARY)}
        length={EProgressLength.FULL}
      />

      <div className="mt-1 mb-2 flex flex-row-reverse items-center justify-between">
        <P small className="text-gray-dark">
          <BalanceFormatter
            inline
            value={remainingAmount || 0}
            currencyCode={currentWallet?.CurrencyCode}
            fixedComponent={children => <span>{children}</span>}
            decimalComponent={children => <span>{children}</span>}
          />
          <span>&nbsp;remaining</span>
        </P>
      </div>
    </div>
  );
};
