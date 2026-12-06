import { breakpoint } from 'constants/breakpoints';
import { Button, CardsLimitProgressBar, H1, Icon, P, Skeleton } from 'components';
import { useAppDispatch, useMediaQuery } from 'hooks';
import { EProgressLength } from 'components/cardsLimitProgressBar';
import { EProgressBar } from 'enums/progressBar';
import { BalanceFormatter } from 'helpers/balanceFormatter';
import { getProgressBarColor } from 'utils/cardUtils';

import { setAccountOpenDrawer } from 'modules/account/_store/accountSlice';
import { EAccountDrawers } from 'modules/account/_store/accountSlice.types';
import { AccountHeaderProps } from './AccountHeader/AccountHeader';

const AccountBalanceWhenCollapsed: React.FC<AccountHeaderProps> = ({
  isLoadingWallets,
  currentWallet,
}) => {
  const progress = currentWallet
    ? (currentWallet.Balance / currentWallet.MaxBalanceLimit) * 100
    : 0;
  const remainingAmount = (currentWallet?.MaxBalanceLimit || 0) - (currentWallet?.Balance || 0);

  const dispatch = useAppDispatch();
  const isMobile = useMediaQuery(breakpoint.mobile, breakpoint.tablet);
  const isTablet = useMediaQuery(breakpoint.tablet, breakpoint.desktop);

  const openMoreActionsDrawer = () => {
    dispatch(setAccountOpenDrawer(EAccountDrawers.MORE_SETTINGS));
  };
  const openMoneyToWalletDrawer = () => {
    dispatch(setAccountOpenDrawer(EAccountDrawers.MONEY_TO_WALLET));
  };

  const WrapperDiv = ({ children }: { children: React.ReactNode }) => {
    return (
      <div
        className={`fixed top-0 right-0 left-[0px] z-40 
        mx-4 min-w-[468px] rounded-[4px] bg-white pt-5 dark:bg-secondary-space-blue lg:left-[240px]`}>
        <div
          className={`flex h-[175px] w-full flex-col items-center justify-between rounded-lg bg-secondary-blue 
        p-6 text-white`}>
          {children}
        </div>
      </div>
    );
  };

  const AccountLimit = () => {
    return (
      <div className="w-full">
        <div className="mt-4 mb-2 flex items-center justify-between">
          <P>Account limit</P>
          <P small className="text-white">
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
          <P small className="text-white">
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

  const HeaderActions = ({ buttonText }: { buttonText: 'long' | 'short' | 'none' }) => {
    return (
      <div className="mx-1 flex gap-4">
        <Button
          className="whitespace-nowrap"
          variant="primary"
          startIcon="plus-square"
          onClick={openMoneyToWalletDrawer}>
          {buttonText === 'long' ? 'Add money to money' : buttonText === 'short' ? 'Add money' : ''}
        </Button>
        <Button
          className="whitespace-nowrap"
          variant="secondary"
          startIcon="additional-settings"
          onClick={openMoreActionsDrawer}>
          {buttonText === 'long' ? 'More actions' : buttonText === 'short' ? 'Actions' : ''}
        </Button>
      </div>
    );
  };

  if (isTablet) {
    return (
      <WrapperDiv>
        <div className="flex w-full justify-between gap-4">
          <div className="flex flex-col tablet:text-sm">
            {isLoadingWallets ? (
              <Skeleton width={134} height={42} />
            ) : (
              <P className="font-medium">Account</P>
            )}
            {isLoadingWallets ? (
              'Loading...'
            ) : (
              <BalanceFormatter
                value={currentWallet?.Balance || 0}
                currencyCode={currentWallet?.CurrencyCode}
                fixedComponent={children => <H1 bold>{children}</H1>}
                decimalComponent={children => (
                  <P className="self-end" medium semibold>
                    {children}
                  </P>
                )}
              />
            )}
          </div>
          <HeaderActions buttonText="short" />
        </div>
        <AccountLimit />
      </WrapperDiv>
    );
  }
  if (isMobile) {
    return (
      <WrapperDiv>
        <div className="flex w-full justify-between gap-9">
          <div className="flex items-center gap-4">
            <div className="flex flex-col">
              {isLoadingWallets ? (
                <Skeleton width={134} height={42} />
              ) : (
                <P className="font-medium">Account</P>
              )}
              {isLoadingWallets ? (
                'Loading...'
              ) : (
                <BalanceFormatter
                  value={currentWallet?.Balance || 0}
                  currencyCode={currentWallet?.CurrencyCode}
                  fixedComponent={children => <H1 bold>{children}</H1>}
                  decimalComponent={children => (
                    <P className="self-end" medium semibold>
                      {children}
                    </P>
                  )}
                />
              )}
            </div>
          </div>
          <HeaderActions buttonText="none" />
        </div>
        <AccountLimit />
      </WrapperDiv>
    );
  }
  return (
    <WrapperDiv>
      <div className="flex w-full justify-between">
        <div className="flex items-center gap-4">
          <Icon name="payment-method" className="!h-[45px] !w-[45px] text-white" size="large" />
          <div className="flex flex-col">
            {isLoadingWallets ? (
              <Skeleton width={134} height={42} />
            ) : (
              <P className="font-medium">Account</P>
            )}
            {isLoadingWallets ? (
              'Loading...'
            ) : (
              <BalanceFormatter
                value={currentWallet?.Balance || 0}
                currencyCode={currentWallet?.CurrencyCode}
                fixedComponent={children => <H1 bold>{children}</H1>}
                decimalComponent={children => (
                  <P className="self-end" medium semibold>
                    {children}
                  </P>
                )}
              />
            )}
          </div>
        </div>
        <HeaderActions buttonText="long" />
      </div>
      <AccountLimit />
    </WrapperDiv>
  );
};

export default AccountBalanceWhenCollapsed;
