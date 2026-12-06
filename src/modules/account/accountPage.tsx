import { useEffect, useState } from 'react';
import { useAppDispatch } from 'hooks';
import { Skeleton } from 'components';
import AccountHeader from 'modules/account/_components/AccountIndexpage/AccountHeader';
import { WalletOperationsTable } from 'modules/account/_components/AccountIndexpage/WalletOperationsTable';
import {
  clearWalletOperations,
  setAccountOpenDrawer,
  setAccountOpenedTransaction,
} from 'modules/account/_store/accountSlice';
import MoreSettingsDrawer from 'modules/account/_components/Drawers/MoreSettingsDrawer';
import MoneyToWalletDrawer from 'modules/account/_components/Drawers/MoneyToWalletDrawer/MoneyToWalletDrawer';
import AccountTransactionDrawer from 'modules/account/_components/Drawers/AccountTransactionDrawer/AccountTransactionDrawer';
import { EAccountDrawers } from 'modules/account/_store/accountSlice.types';
import { useWalletsAndOperations } from 'modules/account/_hooks/useWalletsAndOperations';
import { TWalletOperation } from 'modules/account/_api/accounts.types';
import PageContainer from 'components/pageLayout/PageContainer';

const AccountPage = () => {
  const PAGE_SIZE = 50;
  const WALLET_OPERATIONS_LIST_ID = 'wallet-operations-list';
  const dispatch = useAppDispatch();
  const [currentPage, setCurrentpage] = useState(1);

  const { walletOperations, isLoadingWallets, isOperationsLoading, currentWallet, getWallet } =
    useWalletsAndOperations(PAGE_SIZE);

  const loadingSkeletonForAccountPage = (
    <div className="mt-10 flex max-w-md flex-col lg:max-w-[780px]">
      <Skeleton width={110} height={24} />
      <Skeleton width={180} height={47} className="mt-1" />
      <Skeleton width={94} height={26} className="mt-8" />
      <Skeleton width={350} height={9} className="mt-2" />
    </div>
  );

  const SCROLLING_BREAK_POINT = 600;
  const [scrolled, setScrolled] = useState(0);

  useEffect(() => {
    window.scroll({ top: 0 });
    getWallet();

    const walletOperationsListEl = document.getElementById(WALLET_OPERATIONS_LIST_ID);
    if (walletOperationsListEl) walletOperationsListEl.addEventListener('scroll', whenScroll);

    // cleanup
    return () => {
      dispatch(clearWalletOperations());
      if (walletOperationsListEl) walletOperationsListEl.removeEventListener('scroll', whenScroll);
    };
  }, []);

  const whenScroll = () => {
    const walletOperationsListEl = document.getElementById(WALLET_OPERATIONS_LIST_ID);
    if (walletOperationsListEl)
      setScrolled(walletOperationsListEl.scrollTop >= SCROLLING_BREAK_POINT ? SCROLLING_BREAK_POINT : 0);
  };

  const openTransactionDrawer = (transaction: TWalletOperation) => {
    dispatch(setAccountOpenedTransaction(transaction));
    dispatch(setAccountOpenDrawer(EAccountDrawers.TRANSACTION_DETAILS));
  };

  return (
    <PageContainer title="Account">
      <AccountHeader
        isScrolled={scrolled >= SCROLLING_BREAK_POINT}
        isLoadingWallets={isLoadingWallets}
        loadingSkeletonForAccountPage={loadingSkeletonForAccountPage}
        currentWallet={currentWallet}
      />

      {/* All Transactions Table */}
      <WalletOperationsTable
        isScrolled={scrolled >= SCROLLING_BREAK_POINT}
        walletId={currentWallet?.Id || ''}
        list={walletOperations.Results}
        totalCount={walletOperations.RowCount}
        currentPage={currentPage}
        pageSize={PAGE_SIZE}
        loading={isLoadingWallets || isOperationsLoading}
        onSetCurrentPage={setCurrentpage}
        onTransactionClick={openTransactionDrawer}
      />

      <MoreSettingsDrawer />
      <MoneyToWalletDrawer />
      <AccountTransactionDrawer />
    </PageContainer>
  );
};

export default AccountPage;
