import { Button, H1, Skeleton } from 'components';
import { useAppDispatch } from 'hooks';
import { TWallet } from 'modules/account/_api/accounts.types';
import { setAccountOpenDrawer } from 'modules/account/_store/accountSlice';
import { EAccountDrawers } from 'modules/account/_store/accountSlice.types';

import { AccountBalance } from '../AccountBalance';
import AccountBalanceWhenCollapsed from '../AccountBalanceWhenCollapsed';

import classes from './accountHeader.module.css';

export interface AccountHeaderProps {
  isScrolled: boolean;
  isLoadingWallets: boolean;
  loadingSkeletonForAccountPage: JSX.Element;
  currentWallet: TWallet | undefined;
}
const AccountHeader: React.FC<AccountHeaderProps> = ({
  isScrolled,
  isLoadingWallets,
  loadingSkeletonForAccountPage,
  currentWallet,
}) => {
  const dispatch = useAppDispatch();

  const openMoreActionsDrawer = () => {
    dispatch(setAccountOpenDrawer(EAccountDrawers.MORE_SETTINGS));
  };
  const openMoneyToWalletDrawer = () => {
    dispatch(setAccountOpenDrawer(EAccountDrawers.MONEY_TO_WALLET));
  };

  return (
    <>
      <div className={`${isScrolled ? classes['transition-out'] : classes['transition-in']}`}>
        {/* Page Header */}
        {/* <div className="sm:hidden">
          {isLoadingWallets ? <Skeleton width={134} height={42} /> : <H1 bold>Account</H1>}
        </div> */}

        {/* Balance Section */}
        {isLoadingWallets ? (
          loadingSkeletonForAccountPage
        ) : (
          <AccountBalance currentWallet={currentWallet} />
        )}

        {/* Buttons Section */}
        <div className="mt-3 flex flex-col gap-6 tablet:flex-row">
          {isLoadingWallets ? (
            <>
              <Skeleton width={242} height={58} />
              <Skeleton width={242} height={58} />
            </>
          ) : (
            <>
              <Button variant="primary" startIcon="plus-square" onClick={openMoneyToWalletDrawer}>
                Add money to wallet
              </Button>
              <Button
                variant="secondary"
                startIcon="additional-settings"
                onClick={openMoreActionsDrawer}>
                More actions
              </Button>
            </>
          )}
        </div>
      </div>
      {isScrolled && (
        <AccountBalanceWhenCollapsed
          currentWallet={currentWallet}
          isScrolled={isScrolled}
          isLoadingWallets={isLoadingWallets}
          loadingSkeletonForAccountPage={loadingSkeletonForAccountPage}
        />
      )}
    </>
  );
};

export default AccountHeader;
